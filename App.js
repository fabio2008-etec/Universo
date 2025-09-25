import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Pressable } from 'react-native';

import { estilo } from './Estilos';

import imgT from './assets/Universe.png'; // Importando a imagem do diretório assets


export default function App(props) {
  return (
    <View style={estilo.container}>

      <Image source={imgT} style={estilo.cardImg} />
      <Text style={ estilo.titulo }>Conheça um pouco sobre o universo</Text>
      <Text style={ estilo.descricao }>Toque nos botões abaixo e conheça um pouco mais sobre o que existe no céu.</Text>

<View style={estilo.boxBotao}>
 <Pressable
          onPress={ () => { props.navigation.navigate("Planetas") } }

          style={ estilo.botao }
          
          ><Text style={estilo.botaoTexto}>Planetas</Text>
</Pressable>
 <Pressable
          onPress={ () => { props.navigation.navigate("Galáxias") } }
          style={ estilo.botao }
><Text style={estilo.botaoTexto}> Galáxias</Text></Pressable>
 <Pressable
          onPress={ () => { props.navigation.navigate("Buraco Negro") } }
          style={ estilo.botao }
><Text style={estilo.botaoTexto}> Buraco Negro</Text></Pressable>
</View>
      <StatusBar style="auto" />

    </View>
  );
}

