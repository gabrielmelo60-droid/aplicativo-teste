import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native"
import { router } from "expo-router"

function navegue() {
    router.navigate("./pag2")
}

function navegate() {
    router.navigate
}

export default function Index() {
    return (
        <View style={style.corpo}>
            <Image source={require("../assets/images/main_logo.png")} style={style.imagem} ></Image>
            <Text style={style.texto}>AI KI DILICIA</Text>
            <TouchableOpacity style={style.botao}
                onPress={navegue}><Text style={style.texto}>Clique aqui</Text>
            </TouchableOpacity >

        </View >
    )
}

const style = StyleSheet.create({
    texto: {
        fontSize: 26,
        color: "blue",

    },

    botao: {
        backgroundColor: "gray",
        borderRadius: 10,
        width: "20%",
        height: 52,
        alignItems: "center",
    },

    corpo: {
        justifyContent: "center",
        textAlign: "center",
        alignItems: "center",
        gap: 16,
        flex: 1
    },

    imagem: {
        width:"100%",
        height:40
    }


})