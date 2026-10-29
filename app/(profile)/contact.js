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
  useLazyShowContactQuery,
} from "../../redux/contact/ContactApi";



export default function Contact() {


  const [contacts, setContacts] =
    useState([]);



  const [
    showContact,
    {
      isFetching
    }
  ] =
  useLazyShowContactQuery();




  useEffect(()=>{

    getContacts();

  },[]);





  const getContacts = async()=>{


    try{


      const phone =
      await AsyncStorage.getItem(
        "userPhone"
      );



      if(!phone)
      return;



      const response =
      await showContact(phone)
      .unwrap();



      console.log(
        "CONTACT RESPONSE =>",
        response
      );



      setContacts(
        response || []
      );



    }
    catch(error){


      console.log(
        "SHOW CONTACT ERROR =>",
        error
      );


      setContacts([]);


    }


  };







  const renderContact = ({
    item
  }) => (


    <TouchableOpacity

      activeOpacity={0.8}

      style={styles.card}



      onPress={()=>


        router.push({

          pathname:
          "/ContactDetail",


          params:{

            contact:
            JSON.stringify(item)

          }


        })


      }


    >




      <View style={styles.cardHeader}>


        <Text style={styles.contactId}>

          Contact #{item.id || "-"}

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
        {item.Name || "-"}

      </Text>




      <Text style={styles.text}>

        📧 Email:
        {" "}
        {item.EmailAddress || "-"}

      </Text>




      <Text style={styles.text}>

        📍 State:
        {" "}
        {item.StateName || "-"}

      </Text>




      <Text style={styles.text}>

        💼 Occupation:
        {" "}
        {item.SelfOccupationServiceDetail || "-"}

      </Text>




      <Text style={styles.text}>

        📌 Post:
        {" "}
        {item.Post || "-"}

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

          My Contacts

        </Text>




        <TouchableOpacity

          onPress={getContacts}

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


        (

          <View style={styles.loader}>


            <ActivityIndicator

              size="large"

              color="#7C3AED"

            />



            <Text>

              Loading contacts...

            </Text>



          </View>


        )



        :



        (


          <FlatList


            data={contacts}



            renderItem={renderContact}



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

                  name="person-outline"

                  size={60}

                  color="#B8A4E8"

                />



                <Text>

                  No contact found

                </Text>



              </View>


            }


          />


        )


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



contactId:{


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

  color:"#7C3AED",

  fontWeight:"700",


},



loader:{


  flex:1,

  justifyContent:"center",

  alignItems:"center",


},



empty:{


  alignItems:"center",

  marginTop:100,


},



});