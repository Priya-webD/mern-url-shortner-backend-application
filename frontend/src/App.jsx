 /*import { useState } from "react";
import axios from "axios";
import QRCodeGenerate from "qrcode";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;


function App() {

  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const [qrImage, setQrImage] = useState("");

  const handleShorten = async () =>{
    if(!url) return;

    try{
      const res = await axios.post( `${API_BASE_URL}/shorten`,{
        originalUrl: url
      });

      //extract short url from response
      const newShortUrl = res.data.shorturl;
      setShortUrl(newShortUrl);
      setCopied(false); //reset copied state

      const qr = await QRCodeGenerate.toDataURL(newShortUrl);
      setQrImage(qr);

    }catch (err){
      console.log(err);
      alert("Something went wrong");

    }
  }

  const handleCopy = () =>{
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); //reset copied state after 2 seconds
  }

  return <div className = "min-h-screen flex flex-col items-center justify-center p-6">
    <h1 className = "text-4xl font-bold mb-4 text-center"> URL SHORTNER</h1>
    <div className = "flex flex-col gap-3 w-full max-w-3xl">
      <input type = "text" className = "input input-success w-full" placeholder = "Enter URL here" 
      value = {url} onChange = {(e) => setUrl(e.target.value)} />
            <button type="button" onClick={handleShorten} className = "btn btn-primary w-full sm:w-auto">
              Shorten URL
            </button>

    </div>
    {shortUrl && (
      <div className = "flex flex-col items-center mx-w-3xl w-full">
        <p className = "font-medium mb-2"> Your short link: </p>
        <a className = "link link-primary break-all" href= {shortUrl}> 
          {shortUrl}
          </a>
          <button onClick = {handleCopy} className = {
            `btn mt-2 w-full ${copied ? "btn-success": "btn-secondary"}`
          }>
            {copied ? "Copied!" : "Copy"}
          </button>
          <div className = "bg-white p-4 wounded-lg mt-6">
            <p className = "mb-2 text-center font-semibold text-black">
              Scan QR Code:
            </p>
          
         <img src={qrImage} alt="QR Code" width={180} height={180} />
          </div>
          {qrImage && (
            <a href={qrImage} download = "qr-code.png" className = "btn btn-accent mt-3 w-full">
              Download QR Code
            </a>    
          )}

      </div>
    )}
    </div>
}
export default App;
*/
import { useState } from "react";
import axios from "axios";
import QRCodeGenerate from "qrcode";

const API_BASE_URL = import.meta.env.VITE_BACKEND_URL;

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [qrImage, setQrImage] = useState("");
  const [customAlias, setCustomAlias] = useState(false);
  const [aliasValue, setAliasValue] = useState("");

  const handleShorten = async () => {
    if (!url) return;
    try {
      const res = await axios.post(`${API_BASE_URL}/shorten`, {
        originalUrl: url,
      });
      const newShortUrl = res.data.shorturl;
      setShortUrl(newShortUrl);
      setCopied(false);
      const qr = await QRCodeGenerate.toDataURL(newShortUrl);
      setQrImage(qr);
    } catch (err) {
      console.log(err);
      alert("Something went wrong");
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center p-6 pt-12"
      style={{ background: "#0d0d1a", fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
        .shortener-card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 24px; }
        .url-input-wrap { display: flex; align-items: center; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 0 14px; gap: 10px; transition: border 0.2s; }
        .url-input-wrap:focus-within { border-color: #a990ff; }
        .url-input { flex: 1; background: transparent; border: none; outline: none; color: #e2e0f0; font-family: inherit; font-size: 14px; padding: 13px 0; }
        .url-input::placeholder { color: #3e3a58; }
        .alias-input { flex: 1; background: transparent; border: none; outline: none; color: #e2e0f0; font-family: inherit; font-size: 14px; padding: 13px 0; }
        .alias-input::placeholder { color: #3e3a58; }
        .toggle-track { width: 38px; height: 22px; border-radius: 999px; position: relative; cursor: pointer; transition: background 0.2s; flex-shrink: 0; }
        .toggle-thumb { position: absolute; width: 16px; height: 16px; background: #fff; border-radius: 50%; top: 3px; transition: left 0.2s; }
        .shorten-btn { width: 100%; padding: 14px; border: none; border-radius: 10px; font-family: inherit; font-size: 15px; font-weight: 600; cursor: pointer; background: linear-gradient(135deg, #8b5cf6, #a990ff); color: #fff; transition: all 0.2s; }
        .shorten-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(139,92,246,0.35); }
        .copy-btn { padding: 7px 16px; border-radius: 8px; font-family: inherit; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid rgba(169,144,255,0.35); background: rgba(169,144,255,0.12); color: #a990ff; transition: all 0.2s; white-space: nowrap; }
        .copy-btn:hover { background: rgba(169,144,255,0.25); }
        .copy-btn.success { background: rgba(74,222,128,0.15); border-color: rgba(74,222,128,0.35); color: #4ade80; }
        .dl-btn { display: inline-block; padding: 9px 20px; border-radius: 8px; font-family: inherit; font-size: 13px; font-weight: 600; cursor: pointer; border: 1px solid rgba(169,144,255,0.35); background: transparent; color: #a990ff; text-decoration: none; transition: all 0.2s; }
        .dl-btn:hover { background: rgba(169,144,255,0.1); }
        .badge { display: inline-flex; align-items: center; gap: 6px; background: rgba(130,100,255,0.15); border: 1px solid rgba(130,100,255,0.3); border-radius: 999px; padding: 5px 14px; font-size: 11px; font-weight: 600; letter-spacing: 0.08em; color: #a990ff; margin-bottom: 28px; }
        .badge-dot { width: 6px; height: 6px; background: #a990ff; border-radius: 50%; box-shadow: 0 0 6px #a990ff; animation: bdpulse 2s infinite; }
        @keyframes bdpulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>

      <div className="w-full" style={{ maxWidth: 520 }}>
        {/* Badge */}
        <div className="badge">
          <span className="badge-dot" />
          FREE · FAST · FOREVER
        </div>

        {/* Heading */}
        <h1 style={{ fontFamily: "'Syne', sans-serif", fontSize: 50, fontWeight: 800, lineHeight: 1.1, marginBottom: 10 }}>
          <span style={{ color: "#fff" }}>Shorten.</span>
          <br />
          <span style={{ color: "#a990ff" }}>Amplify.</span>
        </h1>
        <p style={{ color: "#6e6a8a", fontSize: 15, marginBottom: 32 }}>
          Transform long URLs into clean, shareable links instantly.
        </p>

        {/* Main Card */}
        <div className="shortener-card" style={{ marginBottom: 14 }}>
          {/* URL Input */}
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", color: "#6e6a8a", marginBottom: 10 }}>
            PASTE YOUR LONG URL
          </p>
          <div className="url-input-wrap" style={{ marginBottom: 16 }}>
            <svg width="16" height="16" fill="none" stroke="#6e6a8a" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
              <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
              <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
            </svg>
            <input
              className="url-input"
              type="text"
              placeholder="https://your-very-long-url.com/goes/here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleShorten()}
            />
          </div>

          {/* Custom Alias Toggle */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: customAlias ? 12 : 18 }}>
            <span style={{ fontSize: 13, fontWeight: 500, color: "#9490b0", letterSpacing: "0.06em" }}>
              CUSTOM ALIAS
            </span>
            <div
              className="toggle-track"
              style={{ background: customAlias ? "#a990ff" : "rgba(255,255,255,0.1)" }}
              onClick={() => setCustomAlias(!customAlias)}
            >
              <div
                className="toggle-thumb"
                style={{ left: customAlias ? 19 : 3 }}
              />
            </div>
          </div>

          {/* Alias Input (shown when toggled) */}
          {customAlias && (
            <div className="url-input-wrap" style={{ marginBottom: 18 }}>
              <svg width="16" height="16" fill="none" stroke="#6e6a8a" strokeWidth="2" viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
                <path d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
              </svg>
              <input
                className="alias-input"
                type="text"
                placeholder="your-custom-alias"
                value={aliasValue}
                onChange={(e) => setAliasValue(e.target.value)}
              />
            </div>
          )}

          <button className="shorten-btn" onClick={handleShorten}>
            ⚡ Shorten URL
          </button>
        </div>

        {/* Recent / Result Card */}
        <div className="shortener-card">
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", color: "#6e6a8a", marginBottom: 16 }}>
            RECENT LINKS
          </p>

          {!shortUrl ? (
            <p style={{ color: "#3e3a58", fontSize: 14, textAlign: "center", padding: "8px 0" }}>
              Your shortened links will appear here
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {/* Link + Copy */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(169,144,255,0.06)", border: "1px solid rgba(169,144,255,0.15)", borderRadius: 10, padding: "10px 14px" }}>
                <a
                  href={shortUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "#a990ff", fontSize: 14, textDecoration: "none", flex: 1, wordBreak: "break-all" }}
                >
                  {shortUrl}
                </a>
                <button className={`copy-btn${copied ? " success" : ""}`} onClick={handleCopy}>
                  {copied ? "✓ Copied!" : "Copy"}
                </button>
              </div>

              {qrImage && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12, marginTop: 8 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: "#6e6a8a", letterSpacing: "0.08em" }}>
                    SCAN QR CODE
                  </p>
                  <div style={{ background: "#fff", padding: 10, borderRadius: 12 }}>
                    <img src={qrImage} alt="QR Code" width={150} height={150} />
                  </div>
                  <a href={qrImage} download="qr-code.png" className="dl-btn">
                    ↓ Download QR Code
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;