import React from 'react'
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import { MaterialIcons, MaterialCommunityIcons, FontAwesome5, FontAwesome6 } from '@expo/vector-icons'
import FontAwesome from '@expo/vector-icons/FontAwesome'

const points = [' Masagni dolores eoquie voluptaquisquam estqui dolorem',
    'Ipsumquia dolor sitamnetase adipiscquam eiuse',
    'Basmodi temporant, ut laboreas dolore magnam aliquam']

const icons = [
    {
        type: FontAwesome,
        name: 'bath'
    },
    {
        type: FontAwesome,
        name: 'heart-o'
    },
    {
        type: MaterialCommunityIcons,
        name: 'lamp'
    },
    {
        type: FontAwesome5,
        name: 'bed'
    },
    {
        type: MaterialIcons,
        name: 'computer'
    },
    {
        type: FontAwesome6,
        name: 'person'
    }

]

export default function Body() {
    return (
        <View>
            <View style={styles.content}>
                <Text style={styles.welcome}>Welcome</Text>
            </View>
            <View style={styles.points}>
                <Text style={styles.title}>Lorem ipsum dolor sit amet</Text>
                <Text style={styles.para}>
                    Masagni dolores eoquie int Basmodi temporant, ut laboreas dolore magnam
                    aliquam kuytase uaeraquis autem vel eum iure reprehend.
                    Unicmquam eius, Basmodi temurer sehsMunim.
                </Text>

                <View >
                    {points.map((item, index) => (
                        <TouchableOpacity key={index}>
                            <Text style={{ color: 'gray' }}><MaterialIcons name="done" size={20} color="#8b2a73" />{item}</Text>
                        </TouchableOpacity>
                    ))}

                </View>
            </View>
            <View style={styles.icons}>
                {icons.map((icon, index) => {
                    const Icon = icon.type;
                    return (
                        <Icon key={index} style={styles.icon} name={icon.name as any} size={50} color='black' />
                    )
                }
                )}
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    content: {
        paddingTop: 15,

    },
    welcome: {
        fontSize: 32,
        textAlign: 'center',
    },
    title: {
        fontSize: 25,
        margin: 10,
        color: '#8b2a73'

    },
    para: {
        fontSize: 18,
        margin: 10
    },
    points: {
        color: 'gray',
        fontSize: 12,
        padding: 12,
        margin: 10,
    },
    icons: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: 20,
        marginTop: 20

    },
    icon: {
        width: '30%',
        textAlign: 'center',
        marginBottom: 45,
    },
    point: {
        color: 'gray'
    }
})