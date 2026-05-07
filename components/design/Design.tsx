import React, { useEffect, useRef, useState } from 'react'
import { NativeScrollEvent, ScrollView, StyleSheet, Text, useWindowDimensions, View, Image, Dimensions, FlatList } from 'react-native'
import { NativeSyntheticEvent } from 'react-native';

export default function Design() {

    const fatlistRef = useRef<FlatList<any>>(null);

    const screenWidth = Dimensions.get('window').width

    const [activeIndex, setActiveIndex] = useState<number>(0);

    useEffect(()=>{
    const interval =   setInterval(()=>{
        const nextIndex = (activeIndex + 1) % slides.length;
            fatlistRef.current?.scrollToIndex({
                index: nextIndex,
                animated: true,
            });
            setActiveIndex(nextIndex)
        },2000)
        return ()=> clearInterval(interval)
    },[activeIndex])

    const slides: any[]= [
       {
        id:'1',
        image:  require('../../assets/nature1.jpg'),
       },
       {
        id:'2',
        image: require('../../assets/nature2.jpg'),
       },
       {
        id:'3',
        image:require('../../assets/nature3.jpg'),
       },
        {
            id:'4',
            image: require('../../assets/nature4.jpg'),
        }
    ]

    
     const scroll = (e: NativeSyntheticEvent<NativeScrollEvent>): void =>{
        const index = Math.round(e.nativeEvent.contentOffset.x / screenWidth);
        setActiveIndex(index);
    }

    const renderItem = ({item}:any)=>{
        return(
            <View style={{width: screenWidth}}>
                <Image source={item.image} style={{height:250, width: screenWidth}}/>
            </View>
        )
    }

  return (
    <View style={styles.container}>
        <Text style={styles.text}>SPECIAL DESIGNS</Text>
        <View style={styles.content}>
            <Text style={[styles.title,{color:'white',fontSize:32,padding:10}]}>Trendy Designs</Text>
            <Text style={[styles.title,{padding:15 , fontSize:20, color:'gray'}]}>Donec non nibh in dui sagittis finibus. Duis suscipit</Text>
            <FlatList 
            ref={fatlistRef}
            data={slides} 
            renderItem={renderItem} 
            keyExtractor={(item)=> item.id} 
            horizontal={true} 
            pagingEnabled={true} 
            onScroll={scroll} 
            >
        </FlatList>
        </View>
            <View style={styles.dots}>
                {slides.map((img,index)=>(
                    <View key={index} style={[styles.dot,{backgroundColor: activeIndex === index ? 'green':'gray'}]}>
                    </View>
                ))} 
           </View>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        alignItems:'center'
    },
    text:{
        marginTop:30,
        textAlign:'center',
        fontSize:32,
        fontWeight:'bold',
        marginBottom:30,
    },
    dots:{
        flexDirection:'row',
        justifyContent:'center',
        marginTop: 25,
    },
    dot:{
        height:10,
        width:10,
        borderRadius:10,
        marginHorizontal: 5
    },
    title:{
        textAlign:'center',
    },
    content:{
        backgroundColor:'purple',
        paddingTop:20,
        width:'90%',
        height:350,
        resizeMode:'cover',
    }
})