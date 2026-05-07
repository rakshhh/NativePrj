import React, { useState } from 'react'
import { Image, Text, TouchableOpacity, View, StyleSheet, ImageSourcePropType } from 'react-native'
import { Modal } from 'react-native'
import { Entypo } from '@expo/vector-icons'

const images: ImageSourcePropType[] =[
    require('../../assets/person1.jpg'),
    require('../../assets/person2.jpg'),
    require('../../assets/person3.jpg'),
    require('../../assets/person4.jpg'),
    require('../../assets/native1.jpg'),
    require('../../assets/native2.jpg'),
    require('../../assets/native3.jpg'),
    require('../../assets/native4.jpg'),
    require('../../assets/person1.jpg'),
    require('../../assets/person2.jpg'),
    require('../../assets/native2.jpg'),
    require('../../assets/native3.jpg')
]

export default function Gallery() {

    const [selectedImage, setSelectedImage] = useState <number | null>(null)

    const nextImage = (): void => {
        setSelectedImage((prev)=>{
            if(prev === null) return prev;
            return (prev + 1) % images.length;
        })
    };

    const prevImage = (): void =>{
        setSelectedImage((prev)=>{
            if(prev === null) return prev;
            return prev === 0 ? images.length -1 : prev -1;
        })
    }

  return (
    <View style={styles.container}>
        <Text style={styles.title}>OUR GALLERY</Text>
        <View style={styles.grid}>
            {images.map((img,index)=>(
                <TouchableOpacity key={index} style={styles.imageBox} onPress={()=> setSelectedImage(index)}>
                    <Image source={img} style={styles.img}/>
                </TouchableOpacity>
            ))}
        </View>
        <Modal visible={selectedImage !== null} transparent animationType="fade">
            <View style={styles.modalContainer}>
                <TouchableOpacity style={styles.close} onPress={()=> setSelectedImage(null)}>
                    <Text style={styles.closeText}>X</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.left} onPress={prevImage}>
                    <Text style={styles.arrow}><Entypo name="arrow-long-left" size={24} color="white" /></Text>
                </TouchableOpacity>
                {selectedImage !== null && (
                    <Image source={images[selectedImage]} style={styles.modalImage}/>
                )}

                <TouchableOpacity style={styles.right} onPress={nextImage}>
                    <Text style={styles.arrow}><Entypo name="arrow-long-right" size={24} color="white" /></Text>
                </TouchableOpacity>
            </View>
        </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        marginTop:30
    },
    title:{
        fontSize:32,
        fontWeight:'bold',
        textAlign:'center',
        marginBottom:25
    },
    grid:{
        flexDirection:'row',
        flexWrap:'wrap',
        width:'100%'
    },
    imageBox:{
        width:'50%',
        height:150
    },
    img:{
        width:'100%',
        height:'100%',
        resizeMode:'cover'
    },
    modalContainer:{
        flex:1,
        backgroundColor:'rgba(0,0,0,0.75)',
        justifyContent:'center',
        alignItems:'center'
    },
    modalImage:{
        width:'80%',
        height:260,
        borderRadius:10,
        borderColor:'white',
        resizeMode:'cover'
    },
    close:{
        position:'absolute',
        top:40,
        right:25,
        zIndex:10
    },
    closeText:{
        color:'white',
        fontSize:45
    },
    left:{
        position: 'absolute',
        left: 10,
        zIndex: 10,
    },
    right:{
        position:'absolute',
        right:10,
        zIndex:10
    },
    arrow:{
        color:'white',
        fontSize:50,
    }
})