import { ImageSourcePropType } from "react-native";

export type CarouselType = {
    id: number;
    title: string;
    imageURL: ImageSourcePropType;
    description: string;
}