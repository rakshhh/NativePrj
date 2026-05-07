import React from 'react'
import { Text, View, StyleSheet, TouchableOpacity } from 'react-native'
import { MaterialIcons,Entypo,Fontisto,EvilIcons,AntDesign,MaterialCommunityIcons } from '@expo/vector-icons'

export default function Footer({goTop}) {


  return (
    <View style={styles.container}>
        <View style={styles.content}>
            <View style={styles.menu}>
                <Text style={{color:'white'}}>Menu</Text>
                    <MaterialCommunityIcons name="menu-down" size={24} color="white" />
            </View>
            
            <TouchableOpacity onPress={goTop} style={styles.top}> 
                <Text><AntDesign name="arrow-up" size={24} color="white" /></Text>
            </TouchableOpacity>
            <Text style={{color:'white'}}><MaterialIcons name="call" size={24} color="white" />+91 8888888888</Text>
        </View>

        <View style={styles.containers}>
            <View style={styles.contacts}>
                <Text style={styles.address}>Our Address</Text>
                <Text style={styles.contact}><Entypo name="location-pin" size={22} color="white" />Chennai, 543</Text>
                <Text style={styles.contact}><MaterialIcons name="call" size={22} color="white" />+91 8888888888</Text>
                <Text style={styles.contact}><Fontisto name="email" size={22} color="white" />info@example.com</Text>
            </View>
            <View style={styles.info}>
                <Text style={styles.name}>TRENDY DESIGNS</Text>
                <View style={styles.icons}>
                    <EvilIcons style={styles.icon} name="sc-facebook" size={24} color="white" />
                    <EvilIcons style={styles.icon} name="sc-twitter" size={24} color="white" />
                    <AntDesign style={styles.icon} name="google-plus" size={22} color="white" />
                </View>
            </View>
        </View>
        <View style={styles.footer}>
            <Text style={{color:'white',paddingTop:30, textAlign:'center'}}>© 2017 Trendy Designs. All rights reserved | Design by <Text style={{color:'#ee75e4'}}>W3layouts</Text></Text>
        </View>
        
        
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor:'black',
        padding:23,
        paddingHorizontal:20
    },
    content:{
        flexDirection:'row',
        justifyContent:'space-between',
        borderBottomWidth:1,
        borderBottomColor:'green',
        paddingBottom:20,
        alignItems:'center'
    },
    contacts:{
        flex:1,
        paddingVertical:30
    },
    address:{
        color:'#a3258e',
        fontSize:28,
        marginBottom:20
    },
    contact:{
        color:'white',
        marginBottom:18,
        fontSize:14,
    },
    info:{
        flex:1,
        alignItems:'center',
    },
    name:{
        color:'white',
        fontSize:26,
        fontWeight:'bold',
        marginBottom:20,
        marginLeft:35
    },
    containers:{
        flexDirection:'row',
        justifyContent:'space-between',
        alignItems:'center'
    },
    icons:{
        flexDirection:'row',
        flexWrap:'wrap',
        justifyContent:'center',
        
    },
    icon:{
        width: 45,
        height:45,
        borderWidth: 1,
        borderColor:'gray',
        textAlign:'center',
        padding:10
    },
    footer:{
        borderTopWidth:1,
        borderTopColor:'gray',
        margin:10,
    },
    top:{
        backgroundColor:'green',
        width:50,
        height:50,
        justifyContent:'center',
        alignItems:'center'
    },
    menu:{
        flexDirection:'row',
        alignItems:'center'
    },
    menucard:{
        backgroundColor:'white',
        width:'60%',
        paddingVertical:20,
        paddingHorizontal:10,
        justifyContent:'center',
        alignItems:'center',
        borderRadius:10
    },
    navigate:{
        lineHeight:36,
        fontSize:24,
        fontWeight:'700',
        includeFontPadding:true

    }
})