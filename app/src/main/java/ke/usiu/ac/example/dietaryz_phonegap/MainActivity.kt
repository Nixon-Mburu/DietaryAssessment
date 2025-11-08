package ke.usiu.ac.example.dietaryz_phonegap

import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.TextView
import android.widget.LinearLayout
import android.util.Log
import androidx.appcompat.app.AppCompatActivity

class MainActivity : AppCompatActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        try {
            val webView = WebView(this)

            try {
                @Suppress("SetJavaScriptEnabled")
                webView.settings.apply {
                    javaScriptEnabled = true
                    domStorageEnabled = true
                }
            } catch (e: Exception) {
                Log.e("MainActivity", "Error setting WebView settings: ${e.message}")
            }

            webView.webViewClient = object : WebViewClient() {
                override fun onReceivedError(view: WebView?, errorCode: Int, description: String?, failingUrl: String?) {
                    Log.e("WebView", "Error: $errorCode - $description - $failingUrl")
                    super.onReceivedError(view, errorCode, description, failingUrl)
                }
            }

            setContentView(webView)

            try {
                webView.loadUrl("file:///android_asset/www/index.html")
            } catch (e: Exception) {
                Log.e("MainActivity", "Error loading URL: ${e.message}")
                showErrorScreen("Failed to load app: ${e.message}")
            }

        } catch (e: Exception) {
            Log.e("MainActivity", "Fatal error in onCreate: ${e.message}", e)
            showErrorScreen("App crashed: ${e.message}")
        }
    }

    private fun showErrorScreen(message: String) {
        try {
            val layout = LinearLayout(this).apply {
                orientation = LinearLayout.VERTICAL
            }

            val textView = TextView(this).apply {
                text = message
                textSize = 16f
                layoutParams = LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT,
                    LinearLayout.LayoutParams.WRAP_CONTENT
                ).apply {
                    setMargins(16, 16, 16, 16)
                }
            }

            layout.addView(textView)
            setContentView(layout)
        } catch (e: Exception) {
            Log.e("MainActivity", "Error showing error screen: ${e.message}")
        }
    }
}