import React from 'react'
import { View, Text, StyleSheet, ImageBackground } from 'react-native'
import { FontAwesome5, SimpleLineIcons, FontAwesome6 } from '@expo/vector-icons'

const details=[
    {
        icon: FontAwesome5,
        name:'home',
        title:'DESIGNS TRENDS',
        para:'Donec non nibh in dui sagittis finibus. Duis suscipit, arcu vel rhoncus molestie, ipsum velit mattis nibh, id congue lacus lorem a elit.'
    },
    {
        icon: SimpleLineIcons,
        name:'note',
        title:'PLANNING',
        para:'Donec non nibh in dui sagittis finibus. Duis suscipit, arcu vel rhoncus molestie, ipsum velit mattis nibh, id congue lacus lorem a elit.'
    },
    {
        icon: FontAwesome6,
        name:'wrench',
        title:'DEVELOP',
        para:'Donec non nibh in dui sagittis finibus. Duis suscipit, arcu vel rhoncus molestie, ipsum velit mattis nibh, id congue lacus lorem a elit.'
    },
]

export default function Services() {
  return (
    <ImageBackground source={require("../../assets/bg.jpg")} resizeMode='cover' style={styles.image}>
        <View style={styles.container}>
            
            <Text style={styles.text}>OUR SERVICES</Text>
            <View style={styles.design}>
            {details.map((item,index)=>{
                    const Icon = item.icon;

                    return(
                        <View style={styles.design}>
                            <Icon name={item.name as any} size={50} color='white'/>
                            <Text style={{paddingTop:30, fontSize:30, color: 'white'}}>{item.title}</Text>
                            <Text style={styles.para}>{item.para}</Text>
                        </View>
                    )
                })}
            </View>
        </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'rgba(0,0,0,0.5)'
    },
    text:{
        paddingTop:30,
        textAlign:'center',
        fontSize: 40,
        color:'green',
        marginBottom:30
    },
    design:{
        padding:20,
    },
    para:{
        paddingTop:30,
        fontSize: 15,
        color:'gray',
        lineHeight: 25
    },
    image:{
        objectFit:'cover',
        flex:1,
    }
})