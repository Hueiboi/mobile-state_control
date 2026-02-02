import { Text, View, TouchableOpacity, StyleSheet } from "react-native";

export default function ColorButton({ title, color, onPress }) {
    const textColor = color === 'yellow' ? 'black' : 'white';
    return (
        <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
            <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 70,
        padding: 10,
        marginVertical: 15,
        alignItems: 'center',
        borderRadius: 5,
        justifyContent: 'center'
    },
    text: {
        color: "white",
        fontSize: 28
    }
})