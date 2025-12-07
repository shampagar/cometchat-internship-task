import "./App.css";
import React, { useEffect, useState } from "react";
import { CometChat } from "@cometchat/chat-sdk-javascript";
import { CometChatUIKitLoginListener } from "@cometchat/chat-uikit-react";

import { CometChatHome } from "CometChat/components/CometChatHome/CometChatHome";
import CometChatLogin from "CometChat/components/CometChatLogin/CometChatLogin";

import { AppContextProvider } from "CometChat/context/AppContext";
import { useCometChatContext } from "CometChat/context/CometChatContext";

import useSystemColorScheme from "CometChat/customHooks";
import useThemeStyles from "CometChat/customHook/useThemeStyles";

import "@cometchat/chat-uikit-react/css-variables.css";

import CometChatAppCredentials from "./CometChat/components/CometChatLogin/CometChatAppCredentials";

function App() {
  const [loggedInUser, setLoggedInUser] =
    useState<CometChat.User | null>(null);

  const { styleFeatures, setStyleFeatures } = useCometChatContext();
  const systemTheme = useSystemColorScheme();
  const getLoggedInUser = CometChatUIKitLoginListener?.getLoggedInUser();

  useThemeStyles(styleFeatures, systemTheme, setStyleFeatures, loggedInUser);

  const hasCredentials =
    !!localStorage.getItem("appId") &&
    !!localStorage.getItem("authKey") &&
    !!localStorage.getItem("region");

  useEffect(() => {
    CometChat.addLoginListener(
      "sample-app",
      new CometChat.LoginListener({
        loginSuccess: (user: CometChat.User) => {
          setLoggedInUser(user);
        },
        logoutSuccess: () => {
          setLoggedInUser(null);
        },
      })
    );

    return () => CometChat.removeLoginListener("sample-app");
  }, []);

  useEffect(() => {
    setLoggedInUser(getLoggedInUser);
  }, [getLoggedInUser]);

  return (
    <div className="App">
      <AppContextProvider>
        {!hasCredentials ? (
          <CometChatAppCredentials />
        ) : loggedInUser ? (
          <CometChatHome />
        ) : (
          <CometChatLogin />
        )}
      </AppContextProvider>
    </div>
  );
}

export default App;
