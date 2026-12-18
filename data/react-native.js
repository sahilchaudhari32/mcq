window.MCQ_BANKS = window.MCQ_BANKS || {};

window.MCQ_BANKS["react-native"] = {
  id: "react-native",
  title: "React Native & Expo",
  emoji: "📱",
  description: "Components, Expo Router, native APIs, sensors, storage & navigation",
  gradient: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
  accent: "#0ea5e9",
  questions: [
    {
      id: 1,
      q: "Which component is used to display text in React Native?",
      options: ["<p>", "<span>", "<Text>", "<label>"],
      ans: 2,
      exp: "React Native does not use HTML tags like <p> or <span>; all text must be wrapped inside the native <Text> component."
    },
    {
      id: 2,
      q: "Which component is used to display a loading indicator?",
      options: ["ActivityIndicator", "LoadingView", "ProgressText", "SpinnerView"],
      ans: 0,
      exp: "ActivityIndicator renders a platform-native circular loading spinner on both iOS and Android."
    },
    {
      id: 3,
      q: "Which Expo package is used to prevent the device screen from automatically sleeping?",
      options: ["expo-screen", "expo-keep-awake", "expo-device", "expo-display"],
      ans: 1,
      exp: "expo-keep-awake provides useKeepAwake() and activateKeepAwakeAsync() to stop the screen from dimming or sleeping."
    },
    {
      id: 4,
      q: "Which FlatList prop is used to display a component at the end of the list?",
      options: ["ListHeaderComponent", "ListFooterComponent", "EndComponent", "FooterView"],
      ans: 1,
      exp: "ListFooterComponent renders a custom header/footer element at the bottom of a FlatList after all items."
    },
    {
      id: 5,
      q: "Which FlatList prop is used to render multiple columns?",
      options: ["columns", "columnCount", "numColumns", "gridCount"],
      ans: 2,
      exp: "Setting numColumns={2} (or higher) turns a vertical FlatList into a multi-column grid layout."
    },
    {
      id: 6,
      q: "Which option is used to customize the background and styling of the tab bar?",
      options: ["headerStyle", "tabBarStyle", "screenStyle", "navigationStyle"],
      ans: 1,
      exp: "tabBarStyle inside screenOptions lets you style the bottom tab bar's backgroundColor, height, border, and shadows."
    },
    {
      id: 7,
      q: "Which option is used to change the title displayed in a Stack screen header?",
      options: ["headerTitle", "title", "screenName", "pageTitle"],
      ans: 1,
      exp: "The title option sets the fallback string displayed in the Stack header (and tab/drawer label unless overridden)."
    },
    {
      id: 8,
      q: "What is the purpose of a route group such as `(auth)` in Expo Router?",
      options: [
        "It creates a URL segment named auth",
        "It groups related routes without adding the group name to the URL",
        "It creates a database collection",
        "It automatically creates login credentials"
      ],
      ans: 1,
      exp: "Parentheses around a folder name like (auth) organize routes and share layouts without appearing in the URL path."
    },
    {
      id: 9,
      q: "Which method is used to get the current geographical location of a device?",
      options: ["getCurrentPositionAsync()", "getLocationAsync()", "fetchLocation()", "getDeviceLocation()"],
      ans: 0,
      exp: "In expo-location, Location.getCurrentPositionAsync() fetches the device's current GPS coordinates once."
    },
    {
      id: 10,
      q: "Which API is used to check the current color scheme of the device?",
      options: ["useTheme()", "useColorScheme()", "getDeviceTheme()", "useAppearanceMode()"],
      ans: 1,
      exp: "useColorScheme() from react-native returns 'light', 'dark', or null based on the user's system appearance."
    },
    {
      id: 11,
      q: "Which method is used to trigger biometric authentication?",
      options: ["loginAsync()", "authenticateAsync()", "verifyUser()", "biometricLogin()"],
      ans: 1,
      exp: "LocalAuthentication.authenticateAsync() prompts the user for Face ID, Touch ID, or fingerprint verification."
    },
    {
      id: 12,
      q: "Which component is designed to render a list of items using lazy rendering?",
      options: ["View", "FlatList", "Text", "Image"],
      ans: 1,
      exp: "FlatList virtualizes list items and only renders those near the viewport, saving memory on long lists."
    },
    {
      id: 13,
      q: "Which React Native API is used to control device vibration?",
      options: ["Device.vibrate()", "Vibration.vibrate()", "Phone.shake()", "Haptic.vibrate()"],
      ans: 1,
      exp: "The built-in Vibration API exposes Vibration.vibrate() to trigger a single vibration or a pattern."
    },
    {
      id: 14,
      q: "What does `isAirplaneModeEnabledAsync()` return?",
      options: [
        "Device battery percentage",
        "Whether airplane mode is enabled",
        "Current GPS coordinates",
        "Wi-Fi password"
      ],
      ans: 1,
      exp: "Network.isAirplaneModeEnabledAsync() in expo-network resolves to a boolean indicating if airplane mode is active."
    },
    {
      id: 15,
      q: "Which package is commonly used for navigation in React Native?",
      options: ["Axios", "React Navigation", "Redux", "Express"],
      ans: 1,
      exp: "React Navigation (and Expo Router built on top of it) is the standard routing and navigation library for React Native."
    },
    {
      id: 16,
      q: "What does the following route represent?\n`app/users/[userId].js`",
      options: [
        "A static users screen",
        "A dynamic user details screen",
        "A drawer screen",
        "A tab layout"
      ],
      ans: 1,
      exp: "Square brackets [userId] create a dynamic route segment that matches any user ID such as /users/42."
    },
    {
      id: 17,
      q: "Which Expo package is used to check the device's network connection state?",
      options: ["expo-device", "expo-network", "expo-location", "expo-internet"],
      ans: 1,
      exp: "expo-network provides network state, IP address, and airplane mode inspection."
    },
    {
      id: 18,
      q: "Which Expo package is commonly used to access device sensors such as accelerometer?",
      options: ["expo-sensors", "expo-location", "expo-camera", "expo-contacts"],
      ans: 0,
      exp: "expo-sensors gives access to Accelerometer, Gyroscope, Magnetometer, Barometer, and Pedometer."
    },
    {
      id: 19,
      q: "Which file is used to define the root layout in Expo Router?",
      options: ["index.js", "_layout.js", "root.js", "app.js"],
      ans: 1,
      exp: "app/_layout.js wraps all routes in the app and is used to configure the root Stack, Tabs, or providers."
    },
    {
      id: 20,
      q: "Which TextInput prop controls the keyboard type?",
      options: ["keyboard", "keyboardType", "inputKeyboard", "typeKeyboard"],
      ans: 1,
      exp: "keyboardType accepts values like 'numeric', 'email-address', or 'phone-pad' to tailor the soft keyboard."
    },
    {
      id: 21,
      q: "What does a folder name enclosed in parentheses represent in Expo Router?",
      options: ["A dynamic route", "A route group", "A hidden JavaScript file", "A navigation error"],
      ans: 1,
      exp: "Parentheses like (tabs) or (auth) denote a route group that does not add a segment to the URL."
    },
    {
      id: 22,
      q: "Which Expo package is used to access the device camera?",
      options: ["expo-location", "expo-camera", "expo-contacts", "expo-network"],
      ans: 1,
      exp: "expo-camera provides CameraView and permission hooks for live camera preview and photo/video capture."
    },
    {
      id: 23,
      q: "Which component is used to display content over the current screen?",
      options: ["View", "Modal", "FlatList", "SafeAreaView"],
      ans: 1,
      exp: "Modal presents content in a native overlay window above the rest of the application UI."
    },
    {
      id: 24,
      q: "What is the purpose of `router.replace()` after a successful login?",
      options: [
        "To create another login screen",
        "To replace the current login route with the home route",
        "To close the application",
        "To restart the navigation stack"
      ],
      ans: 1,
      exp: "router.replace() swaps out the current screen so pressing the back button won't return the user to the login form."
    },
    {
      id: 25,
      q: "Which component is used to display multiline text input?",
      options: ["Text", "Button", "TextInput", "Image"],
      ans: 2,
      exp: "TextInput handles both single-line and multi-line text entry (with the multiline prop)."
    },
    {
      id: 26,
      q: "Which method returns the types of biometric authentication supported by the device?",
      options: [
        "getSupportedTypes()",
        "supportedAuthenticationTypesAsync()",
        "getAuthenticationMethods()",
        "checkBiometrics()"
      ],
      ans: 1,
      exp: "LocalAuthentication.supportedAuthenticationTypesAsync() returns an array of supported methods (Fingerprint, Facial Recognition, Iris)."
    },
    {
      id: 27,
      q: "Which Expo package is used to control the device screen orientation?",
      options: ["expo-screen-orientation", "expo-device", "expo-display", "expo-screen"],
      ans: 0,
      exp: "expo-screen-orientation lets you lock, unlock, and listen for portrait/landscape orientation changes."
    },
    {
      id: 28,
      q: "Which React Native API is used to detect the hardware back button press on Android?",
      options: ["BackButton", "BackHandler", "NavigationHandler", "AndroidBack"],
      ans: 1,
      exp: "BackHandler.addEventListener('hardwareBackPress', ...) intercepts Android's physical/gesture back button."
    },
    {
      id: 29,
      q: "Which component is used to detect a long press interaction?",
      options: ["Image", "TextInput", "Pressable", "ScrollView"],
      ans: 2,
      exp: "Pressable supports rich press interactions including onPress, onPressIn, onPressOut, and onLongPress."
    },
    {
      id: 30,
      q: "In which file is the Tabs layout generally defined?",
      options: ["app/index.js", "app/_layout.js", "app/(tabs)/_layout.js", "package.json"],
      ans: 2,
      exp: "Placing _layout.js inside app/(tabs)/ defines a tab navigator for all screens in that group."
    },
    {
      id: 31,
      q: "Which component is used to configure individual screens inside a Stack layout?",
      options: ["Stack.Item", "Stack.Screen", "Stack.Route", "Stack.Page"],
      ans: 1,
      exp: "Stack.Screen accepts name and options props to configure each screen in a Stack navigator."
    },
    {
      id: 32,
      q: "Which Hook is used to monitor network state in Expo Network?",
      options: ["useInternet()", "useNetworkState()", "useConnection()", "useDeviceNetwork()"],
      ans: 1,
      exp: "useNetworkState() from expo-network subscribes to connectivity changes and returns the current NetworkState."
    },
    {
      id: 33,
      q: "Which API is commonly used to create styles in React Native?",
      options: ["CSS.create()", "StyleSheet.create()", "React.createStyle()", "Component.create()"],
      ans: 1,
      exp: "StyleSheet.create() validates and optimizes style objects at definition time."
    },
    {
      id: 34,
      q: "Which Hook is used to access the router object programmatically?",
      options: ["useNavigation()", "useRouter()", "useRoute()", "useScreen()"],
      ans: 1,
      exp: "useRouter() from expo-router returns the router instance with push(), replace(), back(), and dismiss()."
    },
    {
      id: 35,
      q: "Which React Native API is used to detect the current operating system?",
      options: ["Device.OS", "Platform.OS", "System.OS", "Native.OS"],
      ans: 1,
      exp: "Platform.OS returns 'ios', 'android', or 'web' so you can write platform-specific logic."
    },
    {
      id: 36,
      q: "Which method is used to listen for network state changes?",
      options: ["addNetworkStateListener()", "watchInternet()", "trackConnection()", "listenNetwork()"],
      ans: 0,
      exp: "Network.addNetworkStateListener(callback) registers a listener that fires when connectivity changes."
    },
    {
      id: 37,
      q: "Which Expo package is used for biometric authentication, such as fingerprint and Face ID?",
      options: ["expo-secure-store", "expo-local-authentication", "expo-file-system", "expo-device"],
      ans: 1,
      exp: "expo-local-authentication wraps Face ID, Touch ID, and Android BiometricPrompt."
    },
    {
      id: 38,
      q: "Which Stack option is used to hide the navigation header?",
      options: ["headerHidden", "showHeader", "headerShown", "hideNavigation"],
      ans: 2,
      exp: "Setting headerShown: false in screen options hides the top navigation bar."
    },
    {
      id: 39,
      q: "Which prop of Pressable is used to handle a long press?",
      options: ["onHold", "onLongPress", "onDelay", "onPressLong"],
      ans: 1,
      exp: "onLongPress fires when the user holds down on a Pressable beyond the delay threshold."
    },
    {
      id: 40,
      q: "Which Tabs option is used to change the label displayed below a tab icon?",
      options: ["tabBarLabel", "headerTitle", "screenTitle", "tabName"],
      ans: 0,
      exp: "tabBarLabel sets the text shown under the tab bar icon (independently of the header title)."
    },
    {
      id: 41,
      q: "Which React Native API is used to listen for keyboard events?",
      options: ["Keyboard", "TextInput", "KeyboardView", "InputManager"],
      ans: 0,
      exp: "Keyboard.addListener('keyboardDidShow', ...) and Keyboard.dismiss() control and observe the software keyboard."
    },
    {
      id: 42,
      q: "Which component provides touch feedback with a highlight effect?",
      options: ["TouchableHighlight", "TouchableOpacity", "ActivityIndicator", "SafeAreaView"],
      ans: 0,
      exp: "TouchableHighlight darkens or shows an underlayColor when pressed."
    },
    {
      id: 43,
      q: "Which API is used to check the current operating system in React Native?",
      options: ["Device.OS", "Platform.OS", "System.OS", "Native.OS"],
      ans: 1,
      exp: "Platform.OS identifies whether the app is running on 'ios', 'android', or 'web'."
    },
    {
      id: 44,
      q: "Which method is used to retrieve contacts from a device?",
      options: ["getContactsAsync()", "fetchContacts()", "getAllContacts()", "readContacts()"],
      ans: 0,
      exp: "Contacts.getContactsAsync() from expo-contacts fetches the device's address book entries after permission is granted."
    },
    {
      id: 45,
      q: "Which event handler is commonly used to handle a button press in Pressable?",
      options: ["onClick", "onPress", "onChange", "onSubmit"],
      ans: 1,
      exp: "React Native uses onPress for tap/click interactions instead of web's onClick."
    },
    {
      id: 46,
      q: "What is the purpose of requesting runtime permissions in a mobile application?",
      options: [
        "To increase application speed",
        "To allow access to protected device features",
        "To change the application theme",
        "To install new packages"
      ],
      ans: 1,
      exp: "Mobile OSes require explicit user consent at runtime before accessing sensitive APIs like camera, location, or contacts."
    },
    {
      id: 47,
      q: "Which method checks whether biometric hardware is available on a device?",
      options: ["isEnrolledAsync()", "authenticateAsync()", "hasHardwareAsync()", "getBiometricAsync()"],
      ans: 2,
      exp: "LocalAuthentication.hasHardwareAsync() checks if the device physically has a fingerprint or face scanner."
    },
    {
      id: 48,
      q: "Which method is used to retrieve data from AsyncStorage?",
      options: ["fetchItem()", "getItem()", "readData()", "findItem()"],
      ans: 1,
      exp: "AsyncStorage.getItem(key) asynchronously retrieves the string value stored under that key."
    },
    {
      id: 49,
      q: "Which component is more suitable for a very large list of data?",
      options: ["ScrollView", "FlatList", "View", "Text"],
      ans: 1,
      exp: "ScrollView renders all children at once, whereas FlatList lazily renders only visible items for high performance."
    },
    {
      id: 50,
      q: "Which method is used to get the device's IP address?",
      options: ["getIpAddressAsync()", "getNetworkIP()", "fetchIPAddress()", "getDeviceIP()"],
      ans: 0,
      exp: "Network.getIpAddressAsync() in expo-network returns the device's current IPv4 address."
    },
    {
      id: 51,
      q: "Which prop is used to automatically focus a TextInput when it is mounted?",
      options: ["focus", "autoFocus", "autoSelect", "selected"],
      ans: 1,
      exp: "autoFocus={true} focuses the TextInput and opens the keyboard automatically on mount."
    },
    {
      id: 52,
      q: "Which component is used to display a horizontal or vertical scrollable container?",
      options: ["View", "ScrollView", "FlatList", "Pressable"],
      ans: 1,
      exp: "ScrollView is a generic scrolling container for bounded sets of components, supporting both vertical and horizontal scrolling."
    },
    {
      id: 53,
      q: "Which FlatList prop is used to display a component at the beginning of the list?",
      options: ["ListFooterComponent", "ListHeaderComponent", "HeaderView", "StartComponent"],
      ans: 1,
      exp: "ListHeaderComponent renders a sticky or scrollable header above the first item of a FlatList."
    },
    {
      id: 54,
      q: "Which company developed React Native?",
      options: ["Google", "Microsoft", "Meta (Facebook)", "Amazon"],
      ans: 2,
      exp: "Meta (formerly Facebook) created and open-sourced React Native in 2015."
    },
    {
      id: 55,
      q: "Which React Native API is used to show an alert dialog with buttons?",
      options: ["Alert.alert()", "Dialog.show()", "Notification.show()", "Message.alert()"],
      ans: 0,
      exp: "Alert.alert(title, message, buttons) launches a native OS alert popup with customizable action buttons."
    },
    {
      id: 56,
      q: "Which Expo package is used to access the device's current location?",
      options: ["expo-camera", "expo-location", "expo-device", "expo-network"],
      ans: 1,
      exp: "expo-location handles GPS coordinates, geocoding, and background location tracking."
    },
    {
      id: 57,
      q: "What is the purpose of the AbortController API during a file download?",
      options: [
        "To restart the application",
        "To cancel an ongoing download request",
        "To delete all downloaded files",
        "To increase download speed"
      ],
      ans: 1,
      exp: "Passing an AbortController's signal lets you abort an in-progress download or fetch request cleanly."
    },
    {
      id: 58,
      q: "What type of data does AsyncStorage store?",
      options: ["Only images", "Only videos", "Key-value data as strings", "Only database records"],
      ans: 2,
      exp: "AsyncStorage is an unencrypted key-value store where both keys and values must be strings (use JSON.stringify for objects)."
    },
    {
      id: 59,
      q: "Which TextInput prop is used to make an input field accept multiple lines?",
      options: ["multiple", "multiline", "numberOfLines", "textLines"],
      ans: 1,
      exp: "multiline={true} allows users to enter line breaks and wrap text across multiple lines."
    },
    {
      id: 60,
      q: "Which Hook provides updated window dimensions when the screen size changes?",
      options: ["useScreenSize()", "useDimensions()", "useWindowDimensions()", "useDeviceSize()"],
      ans: 2,
      exp: "useWindowDimensions() automatically re-renders your component with updated width and height on rotation or resize."
    },
    {
      id: 61,
      q: "Which method is used to navigate to a new screen while keeping the current screen in the navigation history?",
      options: ["router.replace()", "router.push()", "router.back()", "router.dismiss()"],
      ans: 1,
      exp: "router.push() pushes a new route onto the navigation stack so the user can navigate back."
    },
    {
      id: 62,
      q: "Which method is used to get the device's current geographical location?",
      options: ["getCurrentPositionAsync()", "getLocationAsync()", "fetchLocation()", "getDeviceLocation()"],
      ans: 0,
      exp: "Location.getCurrentPositionAsync() retrieves the device's current latitude and longitude."
    },
    {
      id: 63,
      q: "Which property is used to control the zoom level of the camera?",
      options: ["scale", "zoom", "cameraZoom", "magnification"],
      ans: 1,
      exp: "CameraView accepts a zoom prop (a number between 0 and 1) to control optical/digital zoom."
    },
    {
      id: 64,
      q: "Which route will be represented by the following file?\n`app/about.js`",
      options: ["/home", "/about", "/about/index", "/app/about"],
      ans: 1,
      exp: "In Expo Router's file-based routing, app/about.js maps directly to the /about URL."
    },
    {
      id: 65,
      q: "Which component helps prevent the keyboard from covering input fields?",
      options: ["KeyboardAvoidingView", "ScrollView", "ImageBackground", "FlatList"],
      ans: 0,
      exp: "KeyboardAvoidingView adjusts its height or padding automatically when the on-screen keyboard appears."
    },
    {
      id: 66,
      q: "What is the purpose of a native module in React Native?",
      options: [
        "To write CSS styles",
        "To access platform-specific native functionality",
        "To create HTML pages",
        "To manage JavaScript variables"
      ],
      ans: 1,
      exp: "Native modules bridge JavaScript to Swift/Objective-C (iOS) or Kotlin/Java (Android) APIs not exposed by default."
    },
    {
      id: 67,
      q: "Which TextInput event is triggered when the text value changes?",
      options: ["onPress", "onChangeText", "onSubmitEditing", "onFocus"],
      ans: 1,
      exp: "onChangeText passes the updated string directly as its argument whenever the user types."
    },
    {
      id: 68,
      q: "Which language is primarily used in React Native development?",
      options: ["Python", "Java", "JavaScript", "PHP"],
      ans: 2,
      exp: "React Native apps are written in JavaScript (or TypeScript) using React."
    },
    {
      id: 69,
      q: "Which FlatList prop is used to display content when the list is empty?",
      options: ["EmptyComponent", "ListEmptyComponent", "EmptyList", "NoDataComponent"],
      ans: 1,
      exp: "ListEmptyComponent renders automatically whenever the data array passed to FlatList is empty."
    },
    {
      id: 70,
      q: "Which method replaces the current screen with another screen?",
      options: ["router.push()", "router.back()", "router.replace()", "router.navigateBack()"],
      ans: 2,
      exp: "router.replace() replaces the active route in the stack rather than pushing a new entry."
    },
    {
      id: 71,
      q: "Which TextInput prop controls whether autocorrect is enabled?",
      options: ["autoCorrect", "autoComplete", "autoFix", "correctText"],
      ans: 0,
      exp: "Setting autoCorrect={false} disables OS autocorrection (useful for usernames, emails, or codes)."
    },
    {
      id: 72,
      q: "Which package is commonly used to store small amounts of data locally in React Native?",
      options: ["Express", "AsyncStorage", "Mongoose", "Axios"],
      ans: 1,
      exp: "@react-native-async-storage/async-storage persists small key-value data locally on the device."
    },
    {
      id: 73,
      q: "Which component is used to create bottom tab navigation in Expo Router?",
      options: ["BottomNavigation", "Tabs", "TabBar", "NavigationTabs"],
      ans: 1,
      exp: "Tabs from expo-router renders a bottom tab bar navigator."
    },
    {
      id: 74,
      q: "Which method is used to cancel a scheduled notification using its identifier?",
      options: [
        "removeNotificationAsync()",
        "cancelScheduledNotificationAsync()",
        "deleteNotification()",
        "stopNotification()"
      ],
      ans: 1,
      exp: "Notifications.cancelScheduledNotificationAsync(id) cancels a pending local notification by its ID."
    },
    {
      id: 75,
      q: 'Which value is used to activate flash in CameraView?',
      options: ['flash="on"', 'flash="true"', "flash={1}", 'flash="active"'],
      ans: 0,
      exp: 'CameraView uses string enum values such as "on", "off", or "auto" for the flash prop.'
    },
    {
      id: 76,
      q: "Which FlatList prop is used to provide the array of items?",
      options: ["items", "listData", "data", "source"],
      ans: 2,
      exp: "FlatList requires data (an array) and renderItem (a function) to render a list."
    },
    {
      id: 77,
      q: "Which component provides touch feedback with an opacity change when pressed?",
      options: ["ScrollView", "TouchableOpacity", "FlatList", "KeyboardAvoidingView"],
      ans: 1,
      exp: "TouchableOpacity dims its wrapped children's opacity while pressed down."
    },
    {
      id: 78,
      q: "Which component is used to display an image in React Native?",
      options: ["Picture", "Image", "Img", "ImageView"],
      ans: 1,
      exp: "The built-in <Image> component renders local assets or remote network images."
    },
    {
      id: 79,
      q: "What is the main purpose of Drawer Navigation?",
      options: [
        "To display a side navigation menu",
        "To display a loading indicator",
        "To create a database",
        "To display an image gallery"
      ],
      ans: 0,
      exp: "Drawer navigation provides a slide-out side menu for switching between top-level sections."
    },
    {
      id: 80,
      q: "Which class is used to work with directories in the modern Expo File System API?",
      options: ["Folder", "File", "Directory", "Storage"],
      ans: 2,
      exp: "The modern expo-file-system API provides File and Directory classes for object-oriented file operations."
    },
    {
      id: 81,
      q: "Which method can be used to check whether the navigation stack has a previous screen?",
      options: ["router.hasPrevious()", "router.canGoBack()", "router.isPrevious()", "router.checkBack()"],
      ans: 1,
      exp: "router.canGoBack() returns true if there is a previous route in the history stack."
    },
    {
      id: 82,
      q: "Which method is used to schedule a notification?",
      options: [
        "sendNotification()",
        "createNotification()",
        "scheduleNotificationAsync()",
        "showNotification()"
      ],
      ans: 2,
      exp: "Notifications.scheduleNotificationAsync() queues a local notification immediately or on a trigger."
    },
    {
      id: 83,
      q: "Which Hook returns the current pathname in Expo Router?",
      options: ["useRouter()", "usePathname()", "useLocalSearchParams()", "useSegments()"],
      ans: 1,
      exp: "usePathname() returns the current URL path without query parameters (e.g., '/profile/settings')."
    },
    {
      id: 84,
      q: "Which Hook is useful for performing an effect when a screen gains focus?",
      options: ["useFocusEffect()", "useScreenEffect()", "useActiveEffect()", "useRouteEffect()"],
      ans: 0,
      exp: "useFocusEffect() runs a side effect whenever the user navigates back to or focuses that screen."
    },
    {
      id: 85,
      q: "Which Tabs option is used to display a notification badge on a tab?",
      options: ["badge", "tabBarBadge", "notification", "tabNotification"],
      ans: 1,
      exp: "tabBarBadge displays a small count or text badge on the corner of a tab icon."
    },
    {
      id: 86,
      q: "Which Expo package is used to implement local notifications?",
      options: ["expo-alert", "expo-notifications", "expo-messages", "expo-device"],
      ans: 1,
      exp: "expo-notifications handles both local scheduled notifications and remote push notifications."
    },
    {
      id: 87,
      q: "What is the purpose of the index.js file inside an Expo Router directory?",
      options: [
        "To define the application theme",
        "To represent the default route of that directory",
        "To configure API requests",
        "To define global styles"
      ],
      ans: 1,
      exp: "index.js matches the base path of its parent folder (e.g., app/index.js matches '/')."
    },
    {
      id: 88,
      q: "Which component is used as a basic container in React Native?",
      options: ["<div>", "<View>", "<section>", "<container>"],
      ans: 1,
      exp: "<View> is the fundamental layout container in React Native, analogous to <div> on the web."
    },
    {
      id: 89,
      q: "What is the purpose of the `initialRouteName` option in a navigator?",
      options: [
        "To define the initial route of the navigator",
        "To delete the first screen",
        "To change the application name",
        "To disable navigation"
      ],
      ans: 0,
      exp: "initialRouteName specifies which screen in the navigator should be displayed first by default."
    },
    {
      id: 90,
      q: "Which Expo package is used to access device contacts?",
      options: ["expo-sharing", "expo-contacts", "expo-clipboard", "expo-device"],
      ans: 1,
      exp: "expo-contacts lets you read, add, and present native contact forms."
    },
    {
      id: 91,
      q: "Which component provides a way to handle different touch interactions with a customizable press state?",
      options: ["Pressable", "Text", "Image", "View"],
      ans: 0,
      exp: "Pressable exposes a ({ pressed }) => ... callback for styling and handles tap, long-press, and hover."
    },
    {
      id: 92,
      q: "Which Expo package is used to provide haptic feedback?",
      options: ["expo-vibration", "expo-haptics", "expo-touch", "expo-feedback"],
      ans: 1,
      exp: "expo-haptics triggers subtle native tactile feedback (impact, notification, selection)."
    },
    {
      id: 93,
      q: "Which Expo package is used to access device battery information?",
      options: ["expo-battery", "expo-device", "expo-power", "expo-storage"],
      ans: 0,
      exp: "expo-battery provides battery level, charging state, and low-power mode listeners."
    },
    {
      id: 94,
      q: "Which component is used to display a native alert dialog?",
      options: ["Dialog", "Alert", "Modal", "Notification"],
      ans: 1,
      exp: "Alert.alert() displays a native system dialog box."
    },
    {
      id: 95,
      q: "What is the purpose of `useNavigation()`?",
      options: [
        "To access navigation-related functionality",
        "To create a database",
        "To request permissions",
        "To manage device storage"
      ],
      ans: 0,
      exp: "useNavigation() returns the React Navigation object for dispatching actions or setting screen options."
    },
    {
      id: 96,
      q: "Why is `setNotificationChannelAsync()` used on Android?",
      options: [
        "To access device contacts",
        "To configure notification channels",
        "To capture images",
        "To access device storage"
      ],
      ans: 1,
      exp: "Android 8.0+ requires notifications to be assigned to a channel that controls importance, sound, and vibration."
    },
    {
      id: 97,
      q: "Which method is used to open the native contact form?",
      options: ["addContactAsync()", "createContact()", "presentFormAsync()", "openContactForm()"],
      ans: 2,
      exp: "Contacts.presentFormAsync() opens the OS's native contact creation/editing UI."
    },
    {
      id: 98,
      q: "Which component is used to render different UI content depending on the operating system?",
      options: ["Platform", "PlatformView", "NativeView", "DeviceView"],
      ans: 0,
      exp: "The Platform API (Platform.OS, Platform.select()) lets you conditionally render iOS or Android UI."
    },
    {
      id: 99,
      q: "Which method is used to copy text into the clipboard?",
      options: ["getStringAsync()", "copyTextAsync()", "setStringAsync()", "writeClipboard()"],
      ans: 2,
      exp: "Clipboard.setStringAsync(text) in expo-clipboard copies a string to the system clipboard."
    },
    {
      id: 100,
      q: "Which component acts as a placeholder for the current child route inside a layout?",
      options: ["Slot", "View", "Screen", "Link"],
      ans: 0,
      exp: "<Slot /> in Expo Router renders whichever child route is currently active inside a layout."
    },
    {
      id: 101,
      q: "Which Expo package is used to schedule local notifications?",
      options: ["expo-camera", "expo-notifications", "expo-location", "expo-media-library"],
      ans: 1,
      exp: "expo-notifications provides scheduling, channel setup, and permission APIs for local alerts."
    },
    {
      id: 102,
      q: "Which Expo package is used to select images or videos from the device's media library?",
      options: ["expo-image-picker", "expo-camera", "expo-media", "expo-gallery"],
      ans: 0,
      exp: "expo-image-picker opens the system photo gallery or camera to pick images and videos."
    },
    {
      id: 103,
      q: "Which Expo package is used for fingerprint and Face ID authentication?",
      options: ["expo-authentication", "expo-local-authentication", "expo-security", "expo-biometric"],
      ans: 1,
      exp: "expo-local-authentication provides biometric verification on iOS and Android."
    },
    {
      id: 104,
      q: "What is Expo Router based on?",
      options: ["Component-based routing", "File-based routing", "Database-based routing", "API-based routing"],
      ans: 1,
      exp: "Expo Router automatically derives navigation routes from files inside the app/ directory."
    },
    {
      id: 105,
      q: "Which component is used to create a scrollable list of items?",
      options: ["View", "FlatList", "TextInput", "Image"],
      ans: 1,
      exp: "FlatList efficiently renders scrollable lists of data."
    },
    {
      id: 106,
      q: "Which component helps content avoid overlapping with system interface areas?",
      options: ["SafeAreaView", "Modal", "FlatList", "Pressable"],
      ans: 0,
      exp: "SafeAreaView adds padding so content stays clear of notches, Dynamic Island, and home indicators."
    },
    {
      id: 107,
      q: "Which Expo package is used to access the device clipboard?",
      options: ["expo-sharing", "expo-clipboard", "expo-storage", "expo-copy"],
      ans: 1,
      exp: "expo-clipboard reads from and writes to the device clipboard."
    },
    {
      id: 108,
      q: "Which package is commonly used to display maps in React Native?",
      options: ["expo-maps", "react-native-maps", "expo-location-maps", "react-maps-native"],
      ans: 1,
      exp: "react-native-maps renders native Apple Maps / Google Maps components in React Native."
    },
    {
      id: 109,
      q: "Which Image prop is used to load an image from a remote URL?",
      options: ["source", "uri", "imageURL", "remoteSource"],
      ans: 0,
      exp: "Image takes source={{ uri: 'https://...' }} to load remote images."
    },
    {
      id: 110,
      q: "Which parameter can be used inside the `tabBarIcon` callback to determine whether a tab is selected?",
      options: ["active", "selected", "focused", "current"],
      ans: 2,
      exp: "tabBarIcon receives ({ color, size, focused }) where focused is true when the tab is active."
    },
    {
      id: 111,
      q: "Can Stack Navigation and Tab Navigation be used together in an Expo Router application?",
      options: [
        "No, only one navigation type is allowed",
        "Yes, using nested layouts",
        "Only on Android",
        "Only with Redux"
      ],
      ans: 1,
      exp: "Expo Router supports arbitrarily nesting Stack, Tabs, and Drawer layouts via _layout.js files."
    },
    {
      id: 112,
      q: "What does `reverseGeocodeAsync()` do?",
      options: [
        "Converts an address into coordinates",
        "Converts coordinates into address information",
        "Tracks device movement",
        "Calculates internet speed"
      ],
      ans: 1,
      exp: "Reverse geocoding turns latitude/longitude coordinates into human-readable street, city, and country names."
    },
    {
      id: 113,
      q: "Which React Native API is used to detect application state changes such as active and background?",
      options: ["AppState", "ApplicationStatus", "DeviceState", "ScreenState"],
      ans: 0,
      exp: "AppState notifies your app when it transitions between 'active', 'background', and 'inactive'."
    },
    {
      id: 114,
      q: "Which Expo package is used to access the device's contacts?",
      options: ["expo-contacts", "expo-sharing", "expo-clipboard", "expo-network"],
      ans: 0,
      exp: "expo-contacts provides read and write access to the user's contacts."
    },
    {
      id: 115,
      q: "Which component is used to display an image as the background of another component?",
      options: ["Image", "ImageBackground", "BackgroundImage", "ImageContainer"],
      ans: 1,
      exp: "ImageBackground renders an image behind any child components nested inside it."
    },
    {
      id: 116,
      q: "Which Expo component is used to display a live camera preview?",
      options: ["Camera", "CameraView", "CameraPreview", "ImageCamera"],
      ans: 1,
      exp: "In modern expo-camera, <CameraView> renders the live camera viewfinder."
    },
    {
      id: 117,
      q: "Which component is used to display the device status bar?",
      options: ["NavigationBar", "StatusBar", "HeaderBar", "Toolbar"],
      ans: 1,
      exp: "StatusBar controls the visibility, style (light/dark), and background of the top system status bar."
    },
    {
      id: 118,
      q: "Which React Native API is used to get the device screen dimensions?",
      options: ["ScreenSize", "Dimensions", "DeviceWidth", "WindowSize"],
      ans: 1,
      exp: "Dimensions.get('window') or Dimensions.get('screen') returns width and height in dp."
    },
    {
      id: 119,
      q: "Which method is used to save data in AsyncStorage?",
      options: ["setItem()", "saveData()", "storeItem()", "insertItem()"],
      ans: 0,
      exp: "AsyncStorage.setItem(key, value) persists a string value under the given key."
    },
    {
      id: 120,
      q: "Which React Native API is used to open an external URL?",
      options: ["Navigation.openURL()", "Linking.openURL()", "Browser.open()", "URL.navigate()"],
      ans: 1,
      exp: "Linking.openURL(url) opens web links, phone dialers, mail clients, or deep links."
    },
    {
      id: 121,
      q: "Which directory is generally used for temporary application files?",
      options: ["Paths.document", "Paths.cache", "Paths.bundle", "Paths.download"],
      ans: 1,
      exp: "Paths.cache points to the temporary cache directory that the OS may clear when storage is low."
    },
    {
      id: 122,
      q: "What happens when `href: null` is configured for a tab screen?",
      options: [
        "The screen gets deleted",
        "The screen is hidden from the tab bar",
        "The entire tab navigation stops",
        "The screen becomes a modal"
      ],
      ans: 1,
      exp: "Setting href: null keeps the route navigable programmatically while hiding its button from the tab bar."
    },
    {
      id: 123,
      q: "Which component is used to create drawer navigation in Expo Router?",
      options: ["Drawer", "SideMenu", "NavigationDrawer", "MenuNavigator"],
      ans: 0,
      exp: "Drawer from expo-router/drawer renders a swipeable side navigation drawer."
    },
    {
      id: 124,
      q: "Which component is used to create stack-based navigation in Expo Router?",
      options: ["Stack", "NavigationStack", "RouterStack", "ScreenStack"],
      ans: 0,
      exp: "Stack from expo-router renders a native-like push/pop screen stack."
    },
    {
      id: 125,
      q: "Which ScrollView prop controls whether horizontal scrolling is enabled?",
      options: ["horizontal", "direction", "scrollDirection", "isHorizontal"],
      ans: 0,
      exp: "horizontal={true} switches ScrollView from vertical to left-to-right scrolling."
    },
    {
      id: 126,
      q: "Which component is used to display a button that performs an action when pressed?",
      options: ["TouchableText", "PressableButton", "Button", "Click"],
      ans: 2,
      exp: "<Button title='...' onPress={...} /> is React Native's built-in basic native button component."
    },
    {
      id: 127,
      q: "Which option is commonly used to hide the back button text in a Stack header?",
      options: ["headerBackVisible", "headerBackTitleVisible", "headerBackTitle", "showBackText"],
      ans: 1,
      exp: "headerBackTitleVisible: false hides the previous screen's title next to the iOS back arrow."
    },
    {
      id: 128,
      q: "Which property can be used to check whether a file exists?",
      options: ["file.exists", "file.available", "file.isAvailable", "file.present"],
      ans: 0,
      exp: "In the modern Expo FileSystem File class, file.exists is a boolean indicating presence on disk."
    },
    {
      id: 129,
      q: "What is the purpose of `File.downloadFileAsync()`?",
      options: [
        "To delete a file",
        "To download a file from a URL",
        "To rename a directory",
        "To read a text file"
      ],
      ans: 1,
      exp: "File.downloadFileAsync(url, destination) fetches a remote file and saves it to local storage."
    },
    {
      id: 130,
      q: 'What is the purpose of `presentation: "modal"` in Stack screen options?',
      options: [
        "It disables navigation",
        "It presents the screen as a modal",
        "It creates a bottom tab",
        "It removes the screen from navigation history"
      ],
      ans: 1,
      exp: 'Setting presentation: "modal" slides the screen up as a modal sheet over the previous screen.'
    },
    {
      id: 131,
      q: "Which method is used to capture a picture using CameraView?",
      options: ["takePictureAsync()", "captureImage()", "getPicture()", "savePicture()"],
      ans: 0,
      exp: "Calling cameraRef.current.takePictureAsync() captures a photo and returns its URI and dimensions."
    },
    {
      id: 132,
      q: "Which method checks whether biometric authentication is enrolled on the device?",
      options: ["isEnrolledAsync()", "hasHardwareAsync()", "getEnrolledAsync()", "checkAuthentication()"],
      ans: 0,
      exp: "isEnrolledAsync() verifies that the user has actually registered a fingerprint or Face ID in OS settings."
    },
    {
      id: 133,
      q: "Which Expo package is used to access device media such as photos and videos?",
      options: ["expo-media-library", "expo-file-system", "expo-sharing", "expo-camera"],
      ans: 0,
      exp: "expo-media-library provides access to albums, photos, and videos stored on the device."
    },
    {
      id: 134,
      q: "Which component is used to navigate to another route using a link?",
      options: ["Navigate", "RouterLink", "Link", "ScreenLink"],
      ans: 2,
      exp: "<Link href='/details'> from expo-router enables declarative navigation between routes."
    },
    {
      id: 135,
      q: "Which Expo package provides information about the physical device?",
      options: ["expo-device", "expo-camera", "expo-contacts", "expo-sharing"],
      ans: 0,
      exp: "expo-device exposes device brand, modelName, osVersion, and whether it is a physical device or emulator."
    },
    {
      id: 136,
      q: "Which file is commonly used to define a layout for a particular route group?",
      options: ["index.js", "_layout.js", "package.json", "config.js"],
      ans: 1,
      exp: "Each route group or folder can include its own _layout.js to define a navigator or wrapper for its children."
    },
    {
      id: 137,
      q: "Which Expo package is used to allow users to select documents from their device?",
      options: ["expo-file-system", "expo-document-picker", "expo-sharing", "expo-contacts"],
      ans: 1,
      exp: "expo-document-picker opens the native file browser to pick PDFs, docs, or other files."
    },
    {
      id: 138,
      q: "Which React Native API is commonly used to share text and URLs?",
      options: ["Clipboard", "Share", "Linking", "Alert"],
      ans: 1,
      exp: "Share.share({ message, url }) opens the native OS share sheet."
    },
    {
      id: 139,
      q: "Which prop is used to uniquely identify items in FlatList?",
      options: ["renderItem", "data", "keyExtractor", "ListHeaderComponent"],
      ans: 2,
      exp: "keyExtractor={(item) => item.id} gives React a stable key for each item to optimize list updates."
    },
    {
      id: 140,
      q: "Which FlatList prop is used to define how each item should be rendered?",
      options: ["renderItem", "renderList", "itemRenderer", "displayItem"],
      ans: 0,
      exp: "renderItem={({ item }) => <Row item={item} />} returns the React element for each item in data."
    },
    {
      id: 141,
      q: "Which Expo package is used to work with files and directories?",
      options: ["expo-file-system", "expo-storage", "expo-files", "expo-document"],
      ans: 0,
      exp: "expo-file-system provides APIs for reading, writing, downloading, and managing local files and folders."
    },
    {
      id: 142,
      q: "Which Hook is used to access dynamic route parameters in Expo Router?",
      options: ["useParams()", "useLocalSearchParams()", "useRouteParams()", "useDynamicRoute()"],
      ans: 1,
      exp: "useLocalSearchParams() returns the dynamic segment values and query params for the current screen."
    },
    {
      id: 143,
      q: "Which method is used to navigate to the previous screen?",
      options: ["router.previous()", "router.back()", "router.popScreen()", "router.goBackScreen()"],
      ans: 1,
      exp: "router.back() pops the current screen off the navigation stack."
    },
    {
      id: 144,
      q: "Which method is used to define how notifications should behave when received?",
      options: [
        "setNotificationHandler()",
        "notificationHandler()",
        "createNotificationHandler()",
        "setHandler()"
      ],
      ans: 0,
      exp: "Notifications.setNotificationHandler() configures whether foreground notifications show alerts, sounds, or badges."
    },
    {
      id: 145,
      q: "Which TextInput prop makes the input field behave like a password field?",
      options: ["secureTextEntry", "password", "hideText", "secretInput"],
      ans: 0,
      exp: "secureTextEntry={true} masks typed characters with dots/asterisks."
    },
    {
      id: 146,
      q: "Consider the following folder structure:\n`app/products/[id].js`\nWhat does `[id]` represent?",
      options: ["Static route", "Dynamic route parameter", "Layout component", "Route group"],
      ans: 1,
      exp: "Brackets around [id] tell Expo Router to match any product ID dynamically and pass it as id."
    },
    {
      id: 147,
      q: "Which prop is used to prevent a Pressable component from responding to user interactions?",
      options: ["hidden", "inactive", "disabled", "readonly"],
      ans: 2,
      exp: "disabled={true} prevents Pressable from firing onPress or changing press state."
    },
    {
      id: 148,
      q: "Which Tabs option is used to display an icon in the tab bar?",
      options: ["icon", "tabBarIcon", "screenIcon", "tabIcon"],
      ans: 1,
      exp: "tabBarIcon is a render function returning an icon component for that tab."
    },
    {
      id: 149,
      q: "Which Stack option controls the animation when navigating between screens?",
      options: ["animation", "transitionType", "screenEffect", "navigationStyle"],
      ans: 0,
      exp: "The animation option (e.g., 'slide_from_right', 'fade', 'none') sets screen transition behavior."
    },
    {
      id: 150,
      q: "Which property is used to switch between front and back cameras in CameraView?",
      options: ["cameraType", "facing", "cameraMode", "position"],
      ans: 1,
      exp: 'CameraView uses facing="front" or facing="back" to toggle between cameras.'
    },
    {
      id: 151,
      q: "Which method continuously watches the device's location?",
      options: ["watchLocationAsync()", "getCurrentPositionAsync()", "watchPositionAsync()", "trackLocation()"],
      ans: 2,
      exp: "Location.watchPositionAsync() subscribes to continuous GPS updates as the user moves."
    },
    {
      id: 152,
      q: "What is React Native?",
      options: [
        "A programming language",
        "A framework for building native mobile applications",
        "A database management system",
        "A web browser"
      ],
      ans: 1,
      exp: "React Native is a cross-platform framework for building native iOS and Android apps using React."
    },
    {
      id: 153,
      q: "Which directory is generally used to store application documents?",
      options: ["Paths.cache", "Paths.bundle", "Paths.document", "Paths.temporary"],
      ans: 2,
      exp: "Paths.document is persistent storage for user-generated documents that the OS does not auto-evict."
    },
    {
      id: 154,
      q: "Which method is used to dismiss the current modal screen in Expo Router?",
      options: ["router.remove()", "router.dismiss()", "router.close()", "router.hide()"],
      ans: 1,
      exp: "router.dismiss() closes a modal screen or dismisses screens from the stack."
    },
    {
      id: 155,
      q: "Which component is used to configure an individual tab screen?",
      options: ["Tabs.Screen", "Tabs.Item", "Tab.Screen", "Tab.Route"],
      ans: 0,
      exp: "Tabs.Screen configures options like title, tabBarIcon, and tabBarBadge for each tab."
    },
    {
      id: 156,
      q: "Which package path is commonly used to import the Drawer component in Expo Router?",
      options: ["expo-router/tabs", "expo-router/stack", "expo-router/drawer", "expo-router/menu"],
      ans: 2,
      exp: "Import Drawer from 'expo-router/drawer' to build drawer-based navigation."
    },
    {
      id: 157,
      q: "Which property is commonly used to pass parameters through a Link component?",
      options: ["params", "data", "values", "payload"],
      ans: 0,
      exp: "<Link href={{ pathname: '/user/[id]', params: { id: '42' } }}> passes route parameters."
    },
    {
      id: 158,
      q: "Which Expo package is used to share local files with other applications?",
      options: ["expo-sharing", "expo-contacts", "expo-network", "expo-location"],
      ans: 0,
      exp: "expo-sharing opens the native share dialog for local files such as PDFs or images."
    },
    {
      id: 159,
      q: "Which component is used to redirect a user to another route automatically?",
      options: ["Link", "Stack", "Redirect", "Slot"],
      ans: 2,
      exp: "Rendering <Redirect href='/login' /> immediately redirects the user to another route."
    },
    {
      id: 160,
      q: "Which property is used to define styles in React Native?",
      options: ["className", "style", "css", "stylesheet"],
      ans: 1,
      exp: "Core React Native components accept a style prop taking a style object or array of style objects."
    }
  ]
};
