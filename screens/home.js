import { Heading, Image, Text, FlatList } from "native-base";
import { Box, ScrollView } from "native-base";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Header } from "../components";
import datas from "../datas";

const Home = () => {
    const navigation = useNavigation();




    const renderitem = ({ item }) => {
        return (
            <TouchableOpacity
                activeOpacity={0.5}
                onPress={() => navigation.navigate("News Detail", { item: item })}
            >
                <Box
                    p={"4"}
                    borderBottomColor={"coolGray.300"}
                    borderBottomWidth={1}
                    flexDirection="row"
                    flex={1}
                >
                    <Box flex={1} mr={"4"}>
                        <Image
                            source={{ uri: item.image }}
                            w="full"
                            h="full"
                            alt="Image Data"
                        />
                    </Box>
                    <Box flex={1.8}>
                        <Text fontSize={"sm"}>{item.date}</Text>
                        <Heading lineHeight={"md"} fontSize={"md"}>
                            {item.title}
                        </Heading>
                    </Box>
                </Box>
            </TouchableOpacity>
        );
    };
    return (
        <Box flex={1} bg="white">
            <Header title={"News"} />
            <FlatList
                data={datas}
                renderItem={renderitem}
                keyExtractor={(item) => item.id.toString()}
                showsVerticalScrollIndicator={false}
                ListHeaderComponent={
                    <Box py={"2"} px={"2"} bg="red.700">
                        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                            {datas.slice(0, 5).map((item, index) => {
                                return (
                                    <TouchableOpacity
                                        activeOpacity={0.5}
                                        key={item.id}
                                        onPress={() =>
                                            navigation.navigate("News Detail", { item: item })
                                        }
                                    >
                                        <Box
                                            w={"48"}
                                            mr={"2"}
                                            ml={index === 0 ? "1" : "0"}
                                        >
                                            <Image
                                                source={{ uri: item.image }}
                                                w="full"
                                                h="24"
                                                alt="Image Data"
                                                borderRadius={"sm"}
                                            />
                                            <Box py={"2"}>
                                                <Text fontSize={"2xs"} color="white">
                                                    {item.date}
                                                </Text>
                                                <Heading
                                                    fontSize={"xs"}
                                                    lineHeight={"xs"}
                                                    ellipsizeMode="tail"
                                                    numberOfLines={2}
                                                    color="white"
                                                >
                                                    {item.title}
                                                </Heading>
                                            </Box>
                                        </Box>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </Box>
                }
            />
        </Box>
    );
};

export default Home;