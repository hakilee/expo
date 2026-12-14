package expo.modules.ui.graphics

import android.content.Context
import android.graphics.Bitmap
import android.graphics.drawable.BitmapDrawable
import androidx.test.core.app.ApplicationProvider
import com.google.common.truth.Truth.assertThat
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.runBlocking
import okhttp3.OkHttpClient
import okhttp3.mockwebserver.Dispatcher
import okhttp3.mockwebserver.MockResponse
import okhttp3.mockwebserver.MockWebServer
import okhttp3.mockwebserver.RecordedRequest
import okio.Buffer
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.ByteArrayOutputStream
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [29])
@GraphicsMode(GraphicsMode.Mode.NATIVE)
class ImageLoaderConcurrentProbeTest {
  @Test
  fun sameImageOnFourViews() = runBlocking {
    val loader = ImageLoader(ApplicationProvider.getApplicationContext<Context>(), OkHttpClient())
    val png = ByteArrayOutputStream().use { bytes ->
      val bitmap = Bitmap.createBitmap(1024, 1024, Bitmap.Config.ARGB_8888)
      bitmap.compress(Bitmap.CompressFormat.PNG, 100, bytes)
      bitmap.recycle()
      bytes.toByteArray()
    }
    val arrivals = CountDownLatch(4)
    val server = MockWebServer()
    server.dispatcher = object : Dispatcher() {
      override fun dispatch(request: RecordedRequest): MockResponse {
        if (request.path == "/concurrent.png") {
          arrivals.countDown()
          arrivals.await(2, TimeUnit.SECONDS)
        }
        return MockResponse().setBody(Buffer().write(png))
      }
    }
    server.start()
    try {
      for (phase in listOf("sequential", "concurrent")) {
        val uri = server.url("/" + phase + ".png").toString()
        val start = server.requestCount
        val results = if (phase == "concurrent") {
          List(4) { async { loader.loadFromUri(uri) } }.awaitAll()
        } else {
          List(4) { loader.loadFromUri(uri) }
        }
        assertThat(results.map { it.isSuccess }).doesNotContain(false)
        val images = results.map { (it.drawable as BitmapDrawable).bitmap }.distinct()
        val count = server.requestCount - start
        val allocated = images.sumOf { it.allocationByteCount }
        val repeatResult = loader.loadFromUri(uri)
        assertThat(repeatResult.isSuccess).isTrue()
        val repeatRequests = server.requestCount - start - count
        println("PROBE phase=$phase requests=$count distinctBitmaps=" + images.size + " allocatedBytes=$allocated repeatRequests=$repeatRequests")
        if (phase == "sequential") {
          assertThat(count).isEqualTo(1)
          assertThat(images).hasSize(1)
        }
      }
    } finally {
      loader.close()
      server.shutdown()
    }
  }
}
