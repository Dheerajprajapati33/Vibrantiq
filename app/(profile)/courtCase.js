import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";


import {
  useLazyShowCourtCaseQuery,
} from "../../redux/CourtCase/CaseApi";



export default function CourtCase() {


  const [cases,setCases] =
  useState([]);



  const [
    showCourtCase,
    {
      isFetching
    }
  ] =
  useLazyShowCourtCaseQuery();




  useEffect(()=>{

    getCases();

  },[]);





  const getCases = async()=>{


    try{


      const phone =
      await AsyncStorage.getItem(
        "userPhone"
      );



      if(!phone)
      return;



      const response =
      await showCourtCase(phone)
      .unwrap();



      console.log(
        "COURT CASE RESPONSE =>",
        response
      );



      setCases(
        response || []
      );



    }
    catch(error){


      console.log(
        "SHOW CASE ERROR =>",
        error
      );


      setCases([]);


    }


  };





  const renderCase = ({
    item
  })=>(


    <TouchableOpacity

      activeOpacity={0.8}

      style={styles.card}


      onPress={()=>


        router.push({

          pathname:
          "/CourtCaseDetail",


          params:{

            caseData:
            JSON.stringify(item)

          }


        })


      }


    >



      <View style={styles.cardHeader}>


        <Text style={styles.caseId}>

          Case #{item.id || "-"}

        </Text>



        <Ionicons

          name="chevron-forward"

          size={22}

          color="#7C3AED"

        />


      </View>




      <Text style={styles.text}>

        ⚖️ Court:
        {" "}
        {item.CourtName || "Not Available"}

      </Text>




      <Text style={styles.text}>

        👤 Petitioner:
        {" "}
        {item.PetitionerName || "-"}

      </Text>




      <Text style={styles.text}>

        👥 Respondent:
        {" "}
        {item.RespondentName || "-"}

      </Text>




      <Text style={styles.text}>

        📍 State:
        {" "}
        {item.StateName || "-"}

      </Text>




      <Text style={styles.text}>

        📌 Case Stage:
        {" "}
        {item.CaseStage || "-"}

      </Text>



      <View style={styles.bottom}>

        <Text style={styles.viewText}>

          View Complete Details

        </Text>


      </View>




    </TouchableOpacity>


  );





  return (


    <SafeAreaView style={styles.container}>


      {/* Header */}


      <View style={styles.header}>


        <TouchableOpacity
        onPress={()=>router.back()}
        >

          <Ionicons

          name="arrow-back"

          size={28}

          color="#000"

          />


        </TouchableOpacity>




        <Text style={styles.headerTitle}>

          My Court Cases

        </Text>




        <TouchableOpacity
        onPress={getCases}
        >


          <Ionicons

          name="refresh"

          size={24}

          color="#7C3AED"

          />


        </TouchableOpacity>



      </View>





      {
        isFetching ?


        <View style={styles.loader}>


          <ActivityIndicator

          size="large"

          color="#7C3AED"

          />



          <Text>

          Loading cases...

          </Text>


        </View>


        :



        <FlatList


        data={cases}


        renderItem={renderCase}



        keyExtractor={(item,index)=>

          item.id
          ? item.id.toString()
          : index.toString()

        }



        contentContainerStyle={{

          padding:15,

          paddingBottom:30

        }}



        ListEmptyComponent={


          <View style={styles.empty}>


            <Ionicons

            name="document-text-outline"

            size={60}

            color="#B8A4E8"

            />



            <Text>

            No court case found

            </Text>


          </View>


        }



        />

      }



    </SafeAreaView>


  );

}



const styles = StyleSheet.create({


container:{
flex:1,
backgroundColor:"#F8F5FF",
},


header:{
flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
padding:15,
},


headerTitle:{
fontSize:20,
fontWeight:"700",
color:"#000",
},


card:{
backgroundColor:"#fff",
padding:18,
borderRadius:20,
marginBottom:15,
elevation:5,
},


cardHeader:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:10,
},


caseId:{
fontSize:18,
fontWeight:"700",
color:"#7C3AED",
},


text:{
fontSize:14,
color:"#444",
marginBottom:7,
},


bottom:{
borderTopWidth:1,
borderColor:"#eee",
marginTop:10,
paddingTop:10,
},


viewText:{
textAlign:"right",
fontWeight:"700",
color:"#7C3AED",
},


loader:{
flex:1,
alignItems:"center",
justifyContent:"center",
},


empty:{
alignItems:"center",
marginTop:100,
},


});