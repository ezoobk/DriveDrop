import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import tw from 'twrnc';
import { Ionicons } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';

export default function CarDetailsScreen({ route, navigation }: any) {
  const { car } = route.params;
  const [activeTab, setActiveTab] = useState('reminders');
  const [showQR, setShowQR] = useState(false);
  const mockCarUUID = "car_uuid_9876543210_drivedrop";

  const historyData = [
    { id: 1, date: '2023-10-15', oil: '5W-30', mileage: '12,500', shop: 'ورشة الوفاء' },
    { id: 2, date: '2023-05-20', oil: '5W-30', mileage: '7,500', shop: 'ورشة الوفاء' },
  ];

  const remindersData = [
    { id: 1, title: 'انتهاء التأمين', date: '2024-12-15', urgent: false, icon: 'shield-checkmark' },
    { id: 2, title: 'الفحص الفني', date: '2024-10-22', urgent: true, icon: 'build' },
    { id: 3, title: 'تجديد الاستمارة', date: '2025-01-10', urgent: false, icon: 'document-text' },
  ];

  return (
    <View style={tw`flex-1 bg-slate-900`}>
      {/* Header */}
      <View style={tw`bg-slate-800 pt-16 pb-6 px-6 rounded-b-3xl shadow-md border-b border-slate-700`}>
        <View style={tw`flex-row justify-between items-center mb-6`}>
          <View style={tw`flex-row items-center`}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={tw`mr-4`}>
              <Ionicons name="arrow-back" size={28} color="white" />
            </TouchableOpacity>
            <Text style={tw`text-white text-2xl font-bold`}>{car.make} {car.model}</Text>
          </View>
          <TouchableOpacity 
            style={tw`bg-sky-400 p-2 rounded-xl`}
            onPress={() => setShowQR(true)}
          >
            <Ionicons name="qr-code" size={24} color="#0f172a" />
          </TouchableOpacity>
        </View>
        <View style={tw`flex-row justify-between`}>
          <View style={tw`items-center bg-slate-900 p-3 rounded-xl flex-1 mr-2`}>
            <Text style={tw`text-slate-400 text-xs mb-1`}>الموديل</Text>
            <Text style={tw`text-white font-bold`}>{car.year}</Text>
          </View>
          <View style={tw`items-center bg-slate-900 p-3 rounded-xl flex-1 mx-2`}>
            <Text style={tw`text-slate-400 text-xs mb-1`}>اللوحة</Text>
            <Text style={tw`text-white font-bold`}>{car.plate}</Text>
          </View>
          <View style={tw`items-center bg-slate-900 p-3 rounded-xl flex-1 ml-2`}>
            <Text style={tw`text-slate-400 text-xs mb-1`}>المسافة</Text>
            <Text style={tw`text-sky-400 font-bold`}>14,850</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <View style={tw`flex-row px-6 mt-6 mb-4`}>
        <TouchableOpacity 
          style={tw`flex-1 pb-3 ${activeTab === 'reminders' ? 'border-b-2 border-sky-400' : 'border-b border-slate-700'}`}
          onPress={() => setActiveTab('reminders')}
        >
          <Text style={tw`text-center font-bold ${activeTab === 'reminders' ? 'text-sky-400' : 'text-slate-500'}`}>التذكيرات</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={tw`flex-1 pb-3 ${activeTab === 'history' ? 'border-b-2 border-sky-400' : 'border-b border-slate-700'}`}
          onPress={() => setActiveTab('history')}
        >
          <Text style={tw`text-center font-bold ${activeTab === 'history' ? 'text-sky-400' : 'text-slate-500'}`}>سجل الصيانة</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={tw`px-6`}>
        {activeTab === 'reminders' ? (
          <View>
            {remindersData.map(item => (
              <View key={item.id} style={tw`bg-slate-800 p-5 rounded-2xl mb-4 border border-slate-700 flex-row justify-between items-center`}>
                <View style={tw`flex-row items-center`}>
                  <View style={tw`bg-slate-700 p-3 rounded-full mr-4`}>
                    <Ionicons name={item.icon as any} size={20} color={item.urgent ? '#f87171' : '#38bdf8'} />
                  </View>
                  <View>
                    <Text style={tw`text-white font-bold text-lg mb-1`}>{item.title}</Text>
                    <Text style={tw`${item.urgent ? 'text-red-400' : 'text-slate-400'}`}>{item.date}</Text>
                  </View>
                </View>
              </View>
            ))}
            <TouchableOpacity style={tw`border-2 border-dashed border-slate-600 p-4 rounded-2xl items-center mt-2`}>
              <Text style={tw`text-slate-400 font-bold`}>+ إضافة تذكير مخصص</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            <TouchableOpacity 
              style={tw`bg-slate-800 p-4 rounded-2xl mb-4 items-center border border-sky-900`}
              onPress={() => navigation.navigate('ManualEntry')}
            >
              <Text style={tw`text-sky-400 font-bold`}>+ إدخال تغيير زيت يدوي</Text>
            </TouchableOpacity>

            {historyData.map(item => (
              <View key={item.id} style={tw`bg-slate-800 p-5 rounded-2xl mb-4 border border-slate-700`}>
                <View style={tw`flex-row justify-between mb-2`}>
                  <Text style={tw`text-slate-400`}>{item.date}</Text>
                  <Text style={tw`text-sky-400 font-bold`}>{item.mileage} miles</Text>
                </View>
                <View style={tw`flex-row justify-between items-end`}>
                  <View>
                    <Text style={tw`text-white font-bold text-lg`}>تغيير زيت ({item.oil})</Text>
                    <Text style={tw`text-slate-500`}><Ionicons name="location" size={14} /> {item.shop}</Text>
                  </View>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* QR Code Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={showQR}
        onRequestClose={() => setShowQR(false)}
      >
        <View style={tw`flex-1 bg-slate-900/95 items-center justify-center p-6`}>
          <View style={tw`bg-slate-800 p-8 rounded-3xl items-center w-full max-w-sm border border-slate-700`}>
            <Text style={tw`text-white text-xl font-bold mb-6 text-center`}>
              امسح الرمز لتحديث بيانات الصيانة
            </Text>
            
            <View style={tw`bg-white p-4 rounded-xl shadow-sm mb-8`}>
              <QRCode
                value={mockCarUUID}
                size={220}
                color="#0f172a"
                backgroundColor="white"
              />
            </View>

            <TouchableOpacity 
              style={tw`bg-slate-700 rounded-full py-3 px-8 w-full items-center`}
              onPress={() => setShowQR(false)}
            >
              <Text style={tw`text-white text-base font-bold`}>إغلاق</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
