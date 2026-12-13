import { Pressable , Text } from "react-native";

type ButtonProps =
{
    label: string
    onPress?: ()=> void ;
};
export default function Button({label , onPress} : ButtonProps){
    return(
        <Pressable
            onPress={onPress}
            className="bg-[#1456F0] py-4 rounded-xl items-center "
        >
             <Text className="text-white font-semibold text-base">{label}</Text>
        </Pressable>
    )
}