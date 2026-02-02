import { useState } from "react";
import { Text, View} from "react-native";
import ColorButton from "./button";

const colors = [
    { id: 1, name: "GREEN", code: "green" },
    { id: 2, name: "BLUE", code: "blue" },
    { id: 3, name: "BROWN", code: "brown" },
    { id: 4, name: "YELLOW", code: "yellow" },
    { id: 5, name: "RED", code: "red" },
    { id: 6, name: "BLACK", code: "black" }
]

export default function ParentButton() {
    const [bgColor, setBgColor] = useState(`${colors[0].code}`);

    return (
        <View style={{ flex: 1, backgroundColor: bgColor, padding: 20, justifyContent: 'center' }}>
        {colors.map((item) => (
            <ColorButton 
            key={item.id} 
            title={item.name} 
            color={item.code} 
            onPress={() => setBgColor(item.code)} 
            />
        ))}
        </View>
    )
}
