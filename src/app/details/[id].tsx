import { useMemo } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, Share } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Share2 } from 'lucide-react-native';


export default function Details() {
    const params = useLocalSearchParams();
    const router = useRouter();


    const user = useMemo(() => {
        return params.item ? JSON.parse(params.item as string) : null;
    }, [params.item]);
    if (!user) {
        return (
            <View className="flex-1 justify-center items-center">
                <Text>Usuário não encontrado</Text>
            </View>
        );
    }

    const handleShare = async () => {
        if (!user) return;
        try {
            await Share.share({
                message: `Confira este usuário:
Name: ${user.nome}
Email: ${user.email}
Role: ${user.row_number || 'N/A'}`,
            });
        } catch (error) {
            console.error('Erro ao compartilhar:', error);
        }
    };

    return (
        <>
            <SafeAreaView className="flex-1 bg-bg-secondary" edges={['top']}>
                <View className="flex-row items-center px-4 py-4 mb-4">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="w-10 h-10 bg-white rounded-full items-center justify-center shadow-sm"
                    >
                        <Text className="text-brand-primary text-xl">‹</Text>
                    </TouchableOpacity>
                    <Text className="text-xl font-bold text-text-primary ml-4 flex-1">Detalhes</Text>
                    <TouchableOpacity
                        onPress={handleShare}
                        className="w-10 h-10 bg-brand-soft/20 rounded-full items-center justify-center active:bg-brand-soft/40"
                    >
                        <Share2 size={20} color="#DB7093" />
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={{ padding: 24 }}>
                    <View className="items-center mb-8">
                        <View className="w-24 h-24 bg-brand-light rounded-full items-center justify-center border-4 border-white shadow-md mb-4">
                            {user.avatar ? (
                                <Image source={{ uri: user.avatar }} className="w-24 h-24 rounded-full" />
                            ) : (
                                <Text className="text-4xl text-brand-dark font-bold">{user.nome?.charAt(0)}</Text>
                            )}
                        </View>
                        <Text className="text-2xl font-bold text-brand-dark text-center">{user.nome}</Text>
                        <Text className="text-text-primary text-base text-center mt-1">{user.row_number || 'Usuário'}</Text>
                    </View>

                    <View className="bg-white rounded-3xl p-6 shadow-sm space-y-6">
                        <View>
                            <Text className="text-text-secondary text-sm mb-1 uppercase tracking-wider">Email</Text>
                            <Text className="text-lg text-text-primary font-medium">{user.email}</Text>
                        </View>

                        <View className="h-[1px] bg-gray-100" />

                        <View>
                            <Text className="text-text-secondary text-sm mb-1 uppercase tracking-wider">ID</Text>
                            <Text className="text-lg text-text-primary font-medium">#{user.id}</Text>
                        </View>


                        {useMemo(() => Object.keys(user).map((key) => {
                            if (['id', 'name', 'email', 'avatar', 'role'].includes(key)) return null;
                            return (
                                <View key={key} className="mt-6">
                                    <Text className="text-text-secondary text-sm mb-1 uppercase tracking-wider">{key}</Text>
                                    <Text className="text-lg text-text-primary font-medium">{String((user as any)[key])}</Text>
                                </View>
                            );
                        }), [user])}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </>
    );
}
