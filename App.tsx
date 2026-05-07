import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Header from './components/header/Header';
import Menu from './components/menu/Menu';
import Body from './components/body/Body'
import Services from './components/services/Services';
import Design from './components/design/Design';
import Team from './components/team/Team';
import Gallery from './components/gallery/Gallery';
import Commands from './components/command/Command';
import ContactUs from './components/contact/Contact';
import Footer from './components/footer/Footer';
import { useRef } from 'react';


export default function App() {

  const scrollRef = useRef<ScrollView>(null);

  const goTop = ()=>{
    scrollRef.current?.scrollTo({
      y:0,
      animated: true,
    })
  }

  return (
    <ScrollView style={styles.container} ref={scrollRef}>
      <StatusBar style="auto" />
      <Header/>
      <Menu/>
      <Body/>
      <Services/>
      <Design/>
      <Team/>
      <Gallery/>
      <Commands/>
      <ContactUs/>
      <Footer goTop={goTop}/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});