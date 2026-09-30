import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import tw from 'twrnc';

export default function ManualEntryScreen({ navigation }: any) {
  return (
    <View style={tw`flex-1 bg-slate-900 p-6 pt-16`}>
      <Text style={tw`text-white text-2xl font-bold mb-8`}>إضافة صيانة يدوية</Text>
      
      <View style={tw`bg-slate-800 p-6 rounded-3xl border border-slate-700`}>
        
        <Text style={tw`text-slate-400 mb-2 font-bold`}>المسافة الحالية (كم / ميل)</Text>
        <TextInput
          style={tw`bg-slate-900 text-white p-4 rounded-xl mb-4 border border-slate-700`}
          placeholder="مثال: 15000"
          placeholderTextColor="#64748b"
          keyboardType="numeric"
        />

        <Text style={tw`text-slate-400 mb-2 font-bold`}>نوع الزيت</Text>
        <TextInput
          style={tw`bg-slate-900 text-white p-4 rounded-xl mb-4 border border-slate-700`}
          placeholder="مثال: 5W-30"
          placeholderTextColor="#64748b"
        />

        <TouchableOpacity 
          style={tw`bg-sky-400 p-4 rounded-xl items-center mt-4`}
          onPress={() => navigation.goBack()}
        >
          <Text style={tw`text-slate-900 font-bold text-lg`}>حفظ السجل</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={tw`mt-4 items-center`}
          onPress={() => navigation.goBack()}
        >
          <Text style={tw`text-slate-400 font-bold text-base`}>إلغاء</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
