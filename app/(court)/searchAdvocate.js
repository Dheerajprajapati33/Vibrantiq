import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { WebView } from "react-native-webview";

const searchAdvocate = () => {
const websiteUrl = "https://vibrant.anklegaming.biz/court-connect/advocate-search";
     // yaha apna actual website page URL daalna hai
   
     return (
       <SafeAreaView style={styles.container}>
         <WebView
           source={{ uri: websiteUrl }}
           style={styles.webview}
           javaScriptEnabled={true}
           domStorageEnabled={true}
           startInLoadingState={true}
           renderLoading={() => (
             <View style={styles.loader}>
               <ActivityIndicator size="large" color="#7C3AED" />
               <Text style={styles.loadingText}>Loading Advocate Page...</Text>
             </View>
           )}
           renderError={() => (
             <View style={styles.errorBox}>
               <Text style={styles.errorText}>
                 Page load nahi ho paaya. Please internet connection check karein.
               </Text>
             </View>
           )}
         />
       </SafeAreaView>
     );
   };
  

export default searchAdvocate

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  webview: {
    flex: 1,
  },

  loader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "600",
    color: "#7C3AED",
  },

  errorBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#FFFFFF",
  },

  errorText: {
    fontSize: 16,
    color: "red",
    textAlign: "center",
    fontWeight: "600",
  },
});
