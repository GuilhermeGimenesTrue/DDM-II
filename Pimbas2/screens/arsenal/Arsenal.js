import React from 'react';
import {View,Text,Pressable,ScrollView,Image} from 'react-native';
import styles from './Estilo';
const armas=[
 {n:'01',nome:'MARKSMAN',tipo:'PRECISÃO',desc:'Jogue uma moeda para um ricochete certeiro.',img:require('../../assets/images/marksman.jpg')},
 {n:'02',nome:'JACKHAMMER',tipo:'CURTA DISTÂNCIA',desc:'Velocidade aumenta a potência de um impacto poderoso.',img:require('../../assets/images/nailgun.png')},
 {n:'03',nome:'ROCKET LAUCHER',tipo:'DISPARO FORTE',desc:'Lança um foguete que pode ser montado.',img:require('../../assets/images/rocket_launcher.jpg')}
];
export default function Arsenal({navigation}) {
 return(
  <ScrollView contentContainerStyle={styles.container}>
    
    <Pressable style={styles.voltar} onPress={()=>navigation.navigate('Home')}>
        <Text style={styles.voltarTexto}>← VOLTAR AO MENU</Text>
    
    </Pressable>
    
    <Text style={styles.eyebrow}>BANCO DE DADOS // 01</Text>
    
    <Text style={styles.titulo}>ARSENAL</Text>
    
    <Text style={styles.intro}>FERRAMENTAS DE COMBATE DA MÁQUINA V1.</Text>
    {armas.map(a=><View key={a.n} style={styles.armaCard}><Image source={a.img} style={styles.armaImage} resizeMode="cover"/><View style={styles.armaHeader}><Text style={styles.numero}>{a.n}</Text><Text style={styles.tipo}>{a.tipo}</Text></View><Text style={styles.nome}>{a.nome}</Text><Text style={styles.descricao}>{a.desc}</Text></View>)}
    
    <Pressable style={styles.botao} onPress={()=>navigation.navigate('Inferno')}>
        <Text style={styles.botaoTexto}>AVANÇAR PARA O INFERNO ↗</Text>
    </Pressable>
 </ScrollView>

 )

}
