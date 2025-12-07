/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import {
  CometChatUIKit,
  UIKitSettingsBuilder,
} from "@cometchat/chat-uikit-react";

// CORRECT IMPORTS
import cometChatLogo from "../../assets/cometchat_logo.svg";
import cometChatLogoDark from "../../assets/cometchat_logo_dark.svg";
import usIcon from "../../assets/us-icon.svg";
import euIcon from "../../assets/eu-icon.svg";
import inIcon from "../../assets/in-icon.svg";

import "./CometChatAppCredentials.css";

const CometChatAppCredentials: React.FC = () => {
  const isDarkMode = document.querySelector('[data-theme="dark"]')
    ? true
    : false;

  const [region, setRegion] = useState("us");
  const [appId, setAppId] = useState("");
  const [authKey, setAuthKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      localStorage.setItem("region", region);
      localStorage.setItem("appId", appId);
      localStorage.setItem("authKey", authKey);

      const uiKitSettings = new UIKitSettingsBuilder()
        .setAppId(appId)
        .setRegion(region)
        .setAuthKey(authKey)
        .subscribePresenceForAllUsers()
        .build();

      await CometChatUIKit.init(uiKitSettings);

      window.location.reload();
    } catch (err: any) {
      console.error("Init failed:", err);
      setError("❌ Incorrect App ID / Auth Key / Region. Please check again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cometchat-credentials__page">
      <div className="cometchat-credentials__logo">
        {isDarkMode ? (
          <img src={cometChatLogoDark} alt="CometChat" />
        ) : (
          <img src={cometChatLogo} alt="CometChat" />
        )}
      </div>

      <div className="cometchat-credentials__container">
        <div className="cometchat-credentials__title">App Credentials</div>

        <form onSubmit={handleSubmit} className="cometchat-credentials__form">
          {/* REGION */}
          <div className="cometchat-credentials__form-label">Region</div>
          <div className="cometchat-credentials__region-wrapper">
            <div
              onClick={() => setRegion("us")}
              className={`cometchat-credentials__region ${
                region === "us"
                  ? "cometchat-credentials__region-selected"
                  : ""
              }`}
            >
              <img src={usIcon} alt="US" />
              <div className="cometchat-credentials__region-text">US</div>
            </div>

            <div
              onClick={() => setRegion("eu")}
              className={`cometchat-credentials__region ${
                region === "eu"
                  ? "cometchat-credentials__region-selected"
                  : ""
              }`}
            >
              <img src={euIcon} alt="EU" />
              <div className="cometchat-credentials__region-text">EU</div>
            </div>

            <div
              onClick={() => setRegion("in")}
              className={`cometchat-credentials__region ${
                region === "in"
                  ? "cometchat-credentials__region-selected"
                  : ""
              }`}
            >
              <img src={inIcon} alt="IN" />
              <div className="cometchat-credentials__region-text">IN</div>
            </div>
          </div>

          {/* APP ID */}
          <div className="cometchat-credentials__form-group">
            <label className="cometchat-credentials__form-label">App ID</label>
            <input
              className="cometchat-credentials__form-input"
              type="text"
              placeholder="Enter App ID"
              value={appId}
              onChange={(e) => setAppId(e.target.value)}
              required
            />
          </div>

          {/* AUTH KEY */}
          <div className="cometchat-credentials__form-group">
            <label className="cometchat-credentials__form-label">
              Auth Key
            </label>
            <input
              className="cometchat-credentials__form-input"
              type="text"
              placeholder="Enter Auth Key"
              value={authKey}
              onChange={(e) => setAuthKey(e.target.value)}
              required
            />
          </div>

          {error && <div className="cometchat-credentials__error">{error}</div>}

          <button
            className="cometchat-credentials__button"
            type="submit"
            disabled={loading}
          >
            {loading ? "Please wait..." : "Continue"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CometChatAppCredentials;
