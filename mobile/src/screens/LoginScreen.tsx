import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

export default function LoginScreen({ navigation }: any) {
  const [phone, setPhone] = useState('');

  return (
    <View style={tw`flex-1 bg-slate-900 justify-center p-8`}>
      <View style={tw`items-center mb-12`}>
        <Text style={tw`text-white text-5xl font-bold mb-2`}>Drive Drop</Text>
        <Text style={tw`text-sky-400 text-lg`}>رفيق سيارتك الذكي</Text>
      </View>

      <View style={tw`bg-slate-800 p-6 rounded-3xl border border-slate-700`}>
        <Text style={tw`text-white text-xl font-bold mb-6 text-center`}>تسجيل الدخول</Text>
        
        <TextInput
          style={tw`bg-slate-900 text-white p-4 rounded-xl mb-4 border border-slate-700`}
          placeholder="رقم الهاتف"
          placeholderTextColor="#64748b"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <TouchableOpacity 
          style={tw`bg-sky-400 p-4 rounded-xl items-center`}
          onPress={() => navigation.replace('MainApp')}
        >
          <Text style={tw`text-slate-900 font-bold text-lg`}>دخول</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
