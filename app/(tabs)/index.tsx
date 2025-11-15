import React, {useState} from "react";
import {View, Text, TextInput, Button, Image, StyleSheet, FlatList, TouchableOpacity} from "react-native";

const data = [{id: "1", name: "Alice"}, {id: "2", name: "Roman"}];
export default function HomeScreen(){
  return(
    <View style = {styles.card}>
      <Image
      source={{uri: "https://cdn.dribbble.com/userupload/26760938/file/original-782d6b6824032859747b24a3ac74b7dd.png"}}
      style = {styles.avatar}/>
      <Text style = {styles.name}>Кучинський Дмитро</Text>
      <Text style = {styles.name}>React Native Student</Text>
      <TouchableOpacity>
        <Text style = {styles.btnText}>Follow</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{
    padding: 20,
    backgroundColor: "#726f6fff",
    alignItems: "center",
    borderRadius:15,
  },
  avatar:{
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name:{
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 10,
  },
  text:{
    color: "#555",
    marginTop: 5,
  },
  btn:{
    marginTop: 15,
    backgroundColor: "#1a73e8",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText:{
    color: "#fff",
    fontWeight: "bold",

  }
})