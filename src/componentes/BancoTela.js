import React from "react";
import { View, Text, Image, ScrollView } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function BancoTela() {
    let img1 = require("../img/pato2.jpg"); 
    let autor = "Vini Oliveira e Vini Gabriel";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            
            <View style={estilos.cabecalho}>
                <Image source={img1} style={{ width: 100, height: 100 }} />
                <View style={{ marginLeft: 15 }}>
                    <Text style={[estilos.texto, { color: '#1a2a3a', fontWeight: 'bold' }]}>TECNOLOGIA</Text>
                    <Text style={estilos.titulo}>Banco de dados</Text>
                </View>
            </View>

            <View style={estilos.corpo}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    
                    <Text style={estilos.subtitulo}>O que é?</Text>
                    <Text style={estilos.texto}>
                       O termo “bug” é antigo.{"\n\n"}
                       O primeiro “bug” famoso foi literalmente um inseto preso em um computador nos anos 40.{"\n\n"}
                       Hoje bancos de dados têm mecanismos enormes para evitar corrupção de dados por bugs.
                    </Text>

                    <Text style={estilos.subtitulo}>Curiosidades</Text>
                    <Text style={estilos.texto}>
                        Bancos relacionais dominaram por décadas.{"\n\n"}
                        Sistemas como:{"\n\n"}
                        • PostgreSQL{"\n"}
                        • MySQL{"\n"}
                        • Oracle Database
                    </Text>
                    
                </ScrollView>
            </View>

            <View style={estilos.rodape}>
                <Text style={estilos.texto}>{autor}</Text>
                <Text style={estilos.texto}>{data}</Text>
            </View>

        </View>
    );
}

export default BancoTela;