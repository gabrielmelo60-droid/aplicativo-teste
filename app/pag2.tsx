import React from "react";
import {

View,
Text,
StyleSheet,
Image,
FlatList,
TouchableOpacity,
ScrollView,
Dimensions,
} from "react-native";

type Cantina = {
id: string;
nome: string;
descricao: string;
local: string;
horario: string;
imagem?: string;
};

const CANTINAS: Cantina[] = [
{
    id: "1",
    nome: "Cantina Central",
    descricao: "Tradicional, com opções vegetarianas e pratos rápidos.",
    local: "Bloco A - Térreo",
    horario: "07:30 - 19:00",
    imagem: "https://via.placeholder.com/300x180?text=Cantina+Central",
},
{
    id: "2",
    nome: "Cantina Verde",
    descricao: "Foco em saladas, sucos naturais e lanches leves.",
    local: "Praça de Alimentação",
    horario: "08:00 - 18:00",
    imagem: "https://via.placeholder.com/300x180?text=Cantina+Verde",
},
{
    id: "3",
    nome: "Cantina do Pátio",
    descricao: "Comida caseira, porções e sobremesas artesanais.",
    local: "Pátio Sul",
    horario: "11:00 - 15:00",
    imagem: "https://via.placeholder.com/300x180?text=Cantina+do+Pátio",
},
];

const { width } = Dimensions.get("window");
const CARD_WIDTH = Math.min(360, width - 32);

const CantinaCard: React.FC<{ item: Cantina }> = ({ item }) => {
return (
    <View style={styles.card}>
        {item.imagem ? (
            <Image source={{ uri: item.imagem }} style={styles.image} />
        ) : null}
        <View style={styles.cardContent}>
            <Text style={styles.title}>{item.nome}</Text>
            <Text style={styles.desc}>{item.descricao}</Text>
            <Text style={styles.meta}>Local: {item.local}</Text>
            <Text style={styles.meta}>Horário: {item.horario}</Text>
            <TouchableOpacity style={styles.button} activeOpacity={0.7}>
                <Text style={styles.buttonText}>Ver mais</Text>
            </TouchableOpacity>
        </View>
    </View>
);
};

const Pag2: React.FC = () => {
return (
    <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>Sobre as Cantinas</Text>
        <Text style={styles.intro}>
            As cantinas abaixo oferecem diversas opções de alimentação para alunos
            e funcionários. Clique em "Ver mais" para detalhes.
        </Text>

        <FlatList
            data={CANTINAS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CantinaCard item={item} />}
            contentContainerStyle={styles.list}
            scrollEnabled={false} // Já estamos dentro de ScrollView
        />
    </ScrollView>
);
};

export default Pag2;

const styles = StyleSheet.create({
container: {
    padding: 16,
    paddingBottom: 40,
    backgroundColor: "#f7f7f7",
},
header: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
    color: "#222",
},
intro: {
    fontSize: 14,
    color: "#444",
    marginBottom: 12,
},
list: {
    gap: 12,
},
card: {
    width: CARD_WIDTH,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    alignSelf: "center",
    marginBottom: 12,
},
image: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
},
cardContent: {
    padding: 12,
},
title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 4,
    color: "#111",
},
desc: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
},
meta: {
    fontSize: 13,
    color: "#666",
},
button: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#2b8aef",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
},
buttonText: {
    color: "#fff",
    fontWeight: "600",
},
});