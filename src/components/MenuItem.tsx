import { Pressable, Text,View } from "react-native"
import {Ionicons} from "@expo/vector-icons"
type MenuItemProps = 
{
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    onPress?: () => void ;
    badge?: number
}

export default function MenuItem({label,icon,onPress,badge} : MenuItemProps){
    return(
        <Pressable
            onPress={onPress}
            className="flex-row items-center py-3"
        >
            <Ionicons name={icon} size={22} color="#1456F0" />
            <Text className="flex-1 ml-3 text-base text-[#0F172A]">{label}</Text>
            {badge ? (
                <View className="bg-red-500 rounded-full px-2 py-0.5 mr-2">
                    <Text className="text-white text-xs font-bold">{badge}</Text>
                </View>
            ) : null}
            <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
        </Pressable>
    )

}