import React from "react";
import { View, Text, Image, ScrollView } from 'react-native';
import { estilos } from "../styleSheet/estilos";

function LinuxTela() {
    let img1 = require("../img/pato1.jpg"); 
    let autor = "Vini Oliveira e Vini Gabriel";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>
            
            <View style={estilos.cabecalho}>
                <Image source={img1} style={{ width: 100, height: 100 }} />
                <View style={{ marginLeft: 15 }}>
                    <Text style={[estilos.texto, { color: '#1a2a3a', fontWeight: 'bold' }]}>TECNOLOGIA</Text>
                    <Text style={estilos.titulo}>Linux</Text>
                </View>
            </View>

            <View style={estilos.corpo}>
                <ScrollView showsVerticalScrollIndicator={false}>
                    
                    <Text style={estilos.subtitulo}>Curiosidades sobre Linux</Text>
                    <Text style={estilos.texto}>
                        O Linux está em quase tudo.{"\n\n"}
                        Embora muita gente associe Linux apenas a PCs, ele roda em:{"\n\n"}
                        • Android{"\n"}
                        • Servidores da internet{"\n"}
                        • Supercomputadores{"\n"}
                        • Roteadores{"\n"}
                        • TVs{"\n"}
                        • Carros{"\n"}
                        • Satélites{"\n"}
                        • Até na bolsa de valores{"\n\n"}
                        Mais de 90% dos supercomputadores do mundo usam Linux.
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

export default LinuxTela;