import React from "react";
import { View, Text, Image, ScrollView } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function DockerTela() {
    let img1 = require("../img/pato1.jpg"); 
    let autor = "Vini Oliveira e Vini Gabriel";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            
            <View style={estilos.cabecalho}>
                <Image source={img1} style={{ width: 100, height: 100 }} />
                <View style={{ marginLeft: 15 }}>
                    <Text style={[estilos.texto, { color: '#1a2a3a', fontWeight: 'bold' }]}>TECNOLOGIA</Text>
                    <Text style={estilos.titulo}>Docker</Text>
                </View>
            </View>

            <View style={estilos.corpo}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    <Text style={estilos.subtitulo}>O que é?</Text>
                    <Text style={estilos.texto}>
                        Docker é uma plataforma de código aberto que permite criar, testar e implantar aplicativos em ambientes isolados chamados containers.
                    </Text>

                    <Text style={estilos.subtitulo}>Curiosidades</Text>
                    <Text style={estilos.texto}>
                        Diferente de máquinas virtuais completas, os containers Docker compartilham o mesmo núcleo do sistema operacional hospedeiro, tornando-os extremamente leves e rápidos de iniciar.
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

export default DockerTela;