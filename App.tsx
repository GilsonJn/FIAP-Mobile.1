/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {View, Text, ScrollView, Image, Linking, TouchableOpacity, StyleSheet} from 'react-native';

const App = () => {

  const OpenLinkFiap = () => {
    Linking.openURL('https://www.fiap.com.br')
  };

  const OpenLink = () => {
    Linking.openURL('https://www.fiap.com.br')
  }

  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      margin: 5,
      padding: 7,
      borderWidth: 1,
      borderColor: '#f0f',
      gap: 20,
    }}>

      <ScrollView horizontal={false} style={stylesHome.containerTwo}>
        <TouchableOpacity onPress={OpenLinkFiap}>
          <Image 
            source={{ uri: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fativagruposbf.com.br%2Fparceiro%2Ffiap&psig=AOvVaw3Q3pBtnQIbutNl-qSlxlaP&ust=1756210730669000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKCArPj4pY8DFQAAAAAdAAAAABAE'}} 
            style={stylesHome.img}
            resizeMode="contain"
            />
        </TouchableOpacity>
      </ScrollView>

      <ScrollView horizontal={false} style={stylesHome.containerOne}>
        <Text style={stylesHome.textHead}>FIAP</Text>

        <Text style={stylesHome.text}>1 - Item | FIAP - Engenharia de Software</Text>

        <Text style={stylesHome.text}>2 - Item </Text>

        <Text style={stylesHome.text}>3 - Item </Text>
        <Text>4 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>

        <Text style={stylesHome.text}>3 - Item </Text>
        <Text>4 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
        <Text>2 - Item </Text>
      </ScrollView>

      <ScrollView horizontal={false} style={stylesHome.containerTwo}>
        <TouchableOpacity onPress={OpenLink}>
          <Image 
            source={{ uri: 'https://www.google.com/url?sa=i&url=https%3A%2F%2Fativagruposbf.com.br%2Fparceiro%2Ffiap&psig=AOvVaw3Q3pBtnQIbutNl-qSlxlaP&ust=1756210730669000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCKCArPj4pY8DFQAAAAAdAAAAABAE'}}
            style={stylesHome.img}
            resizeMode='contain'
          />
        </TouchableOpacity>
      </ScrollView>

    </View>
  );
};

const stylesHome = StyleSheet.create({
  containerOne: {
    borderRadius: 7,
    borderColor: '#444',
    backgroundColor: '#DADADA'
  },
  containerTwo: {
    borderWidth: 1,
    borderColor: '#fff',
    margin: 5,
    height: 100
  },
  textHead: {
    fontSize: 30, 
    padding: 20,
    color: '#EC1164',
    textAlign: 'center',
    fontWeight: 'bold',
    fontFamily: "serif",
    fontStyle: "italic"
  },
  text: {
    fontSize: 20,
    padding: 20,
    color: '#F00'
  },
  img: {
    width: 150,
    height: 100,
    padding: 25,
    margin: 2,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#EC1164'
  },
});


export default App;
