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
  useLazyShowGroupAdminQuery,
} from "../../redux/groupadmin/adminApi";



export default function GroupAdmin() {


  const [admins,setAdmins] =
  useState([]);



  const [
    showGroupAdmin,
    {
      isFetching
    }
  ] =
  useLazyShowGroupAdminQuery();




  useEffect(()=>{

    getAdmins();

  },[]);





  const getAdmins = async()=>{


    try{


      const phone =
      await AsyncStorage.getItem(
        "userPhone"
      );



      if(!phone)
      return;



      const response =
      await showGroupAdmin(phone)
      .unwrap();



      console.log(
        "GROUP ADMIN RESPONSE =>",
        response
      );



      setAdmins(
        response || []
      );



    }
    catch(error){


      console.log(
        "SHOW GROUP ADMIN ERROR =>",
        error
      );


      setAdmins([]);


    }


  };






  const renderAdmin = ({
    item
  })=>(


    <TouchableOpacity

      activeOpacity={0.8}

      style={styles.card}


      onPress={()=>


        router.push({

          pathname:
          "/AdminDetail",


          params:{

            admin:
            JSON.stringify(item)

          }


        })


      }

    >



      <View style={styles.cardHeader}>


        <Text style={styles.adminId}>

          Admin #{item.id || "-"}

        </Text>



        <Ionicons

          name="chevron-forward"

          size={22}

          color="#7C3AED"

        />


      </View>





      <Text style={styles.text}>

        👤 Name:
        {" "}
        {item.GroupAdminName || "-"}

      </Text>




      <Text style={styles.text}>

        💼 Post:
        {" "}
        {item.GroupAdminWorkPost || "-"}

      </Text>




      <Text style={styles.text}>

        🆔 Code:
        {" "}
        {item.GroupAdminSelfCode || "-"}

      </Text>




      <Text style={styles.text}>

        🏢 Organisation:
        {" "}
        {item.OrganisationCode || "-"}

      </Text>




      <Text style={styles.text}>

        📍 State:
        {" "}
        {item.StateName || "-"}

      </Text>




      <View style={styles.bottom}>


        <Text style={styles.viewText}>

          View Complete Details

        </Text>


      </View>



    </TouchableOpacity>


  );






  return(


    <SafeAreaView style={styles.container}>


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

          Group Admin

        </Text>





        <TouchableOpacity
        onPress={getAdmins}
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

          Loading admins...

          </Text>


        </View>


        :



        <FlatList


        data={admins}



        renderItem={renderAdmin}



        keyExtractor={(item,index)=>

          item.id
          ?
          item.id.toString()
          :
          index.toString()

        }




        contentContainerStyle={{

          padding:15,

          paddingBottom:30

        }}



        ListEmptyComponent={


          <View style={styles.empty}>


            <Ionicons

            name="people-outline"

            size={60}

            color="#B8A4E8"

            />



            <Text>

            No admin found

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


adminId:{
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