import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { CompositeScreenProps } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

export type RootStackParamList = {
    AuthStack: undefined;
    AppStack: undefined;
};

export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};

export type AppStackParamList = {
    HomeTabs: undefined;
    ExtensionDetail: { extensionId: string };
    Category: { categoryName: string },
    AddNewExtension: undefined;
    EditExtension: { extensionId: string };
};

export type BottomTabParamList = {
    Home: undefined;
    Explore: undefined;
    Search: undefined;
    Me: undefined;
};

export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<AuthStackParamList, T>;

export type BottomTabScreenPropsType<T extends keyof BottomTabParamList> = BottomTabScreenProps<BottomTabParamList, T>;

export type HomeTabScreenProps<T extends keyof BottomTabParamList> = CompositeScreenProps<
    BottomTabScreenProps<BottomTabParamList, T>,
    NativeStackScreenProps<RootStackParamList>
>;