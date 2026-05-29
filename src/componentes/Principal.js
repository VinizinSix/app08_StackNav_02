import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { estilos } from "../styleSheet/estilos";

function Principal({ navigation }) {
    let img1 = require("../img/pato1.jpg");
    let autor = "Vini Oliveira e Vini Gabriel";
    let data = "22/05/2026";

    return (
        <View style={estilos.fundo}>

            <View style={estilos.cabecalho}>
                <Image source={img1} style={{ width: 120, height: 120 }} />
                <View style={{ marginLeft: 15 }}>
                    <Text style={[estilos.texto, { color: "#1a2a3a", fontWeight: "bold" }]}>
                        Tela Principal
                    </Text>
                    <Text style={estilos.titulo}>Tecnologia</Text>
                </View>
            </View>

            <View style={[estilos.corpo, { alignItems: "center" }]}>
                <Text style={estilos.subtitulo}>Curiosidades</Text>

                <TouchableOpacity 
                    style={estilos.botoes}
                    onPress={() => navigation.navigate("DockerTela")}
                >
                    <Text style={estilos.texto}>Docker</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={estilos.botoes}
                    onPress={() => navigation.navigate("LinuxTela")}
                >
                    <Text style={estilos.texto}>Linux Mint</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                    style={estilos.botoes}
                    onPress={() => navigation.navigate("BancoTela")}
                >
                    <Text style={estilos.texto}>Banco de Dados</Text>
                </TouchableOpacity>
            </View>

            <View style={estilos.rodape}>
                <Text style={estilos.texto}>{autor}</Text>
                <Text style={estilos.texto}>{data}</Text>
            </View>

        </View>
    );
}

export default Principal;