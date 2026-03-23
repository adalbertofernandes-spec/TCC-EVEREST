import React, {Component} from "react";
import { View, Text, Image, TextInput, TouchableOpacity, KeyboardAvoidingView} from 'react-native';

class App extends Component {
  render() {

    // Variável do tipo string
    let nome = 'Everest Refrigeração';
    let logo = './assets/Logo.png';
    let corFundo = '#fff';
    let botaoAcessar = 'Acessar';

    return (
      <KeyboardAvoidingView style={{flex: 1, backgroundColor: corFundo, alignItems: 'center', justifyContent: 'center'}} behavior="padding">
        <View>
           <Image 
          source={require(logo)}
          style={{width:250, height:250, top:50, left:20, marginBottom: 10}}
        />
        </View>
        
        <Text style={{left: -70, color: '#070707ff', textAlign: 'center', top:10, fontSize: 18, marginBottom: 20}}>
          E-mail:
        </Text>
         <TextInput 
          style={{height: 30, borderColor: 'gray', borderWidth: 1, width: 200, marginBottom:20, paddingLeft:10,paddingHorizontal: 10, borderRadius: 5, backgroundColor: '#f0f0f0' }}
          placeholder="Digite seu e-mail"
        />

        <Text style={{left: -70, color: '#070707ff', textAlign: 'center', top:10, fontSize: 18, marginBottom: 20}}>
          Senha:
        </Text>
         <TextInput 
          style={{height: 30, borderColor: 'gray', borderWidth: 1, width: 200, marginBottom:20, paddingLeft:10,paddingHorizontal: 10, borderRadius: 5, backgroundColor: '#f0f0f0' }}
          placeholder="Digite sua senha"
          secureTextEntry={true}
        />

        <TouchableOpacity 
          style={{backgroundColor: '#000000ff', padding: 10, borderRadius: 5, width: 180, alignItems: 'center'}}
          onPress={() => alert('Botão Pressionado!')}
        >
          <Text style={{color: '#fff', fontSize: 16}}>
            {botaoAcessar}
          </Text>
        </TouchableOpacity>

        <Text style={{padding:20,fontSize: 16, color: '#046cf5ff'}}>Esqueceu sua senha? Clique aqui!</Text>

        <Text style={{padding:16,fontSize: 16}}>Não tem uma conta? <Text style={{color:"#046cf5ff"}}>Inscreva-se</Text></Text>

      </KeyboardAvoidingView>
    );
  }
}

export default App;