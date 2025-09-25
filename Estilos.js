import { StyleSheet } from "react-native";

export const estilo = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#000000ff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cardImg: {
    width: '90%',
    height: 200,
    marginBottom: 20,
  },
    titulo: { 
    fontSize: 29,
    color: '#ecb754ff',
    marginBottom: 100,
    marginLeft: 20,
    textAlign: 'left',
    },
    descricao: {
      fontSize: 15,
      color: '#ffffff',
        marginBottom: 10,
        marginLeft: 20,
        textAlign: 'left',
        marginTop: -90,
    },
    botaoContainer: {
      backgroundColor: '#ecb754ff',
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
        flexDirection: 'row',     
        alignItems: 'center',
        width: '30%',
        justifyContent:'space-around'  
     },
    boxBotao: {
  flexDirection: 'row',        // coloca os botões lado a lado
  justifyContent: 'space-around', // espaço entre eles
  alignItems: 'center',        
  width: '100%',               
  marginTop: 20,
},

botao: {
  backgroundColor: '#cf9555',
  paddingVertical: 7,
  paddingHorizontal: 20,
  borderRadius: 20,
},

botaoTexto: {
  color: '#000000ff',
  fontWeight: 'bold',
  textAlign: 'center',
},


    
});