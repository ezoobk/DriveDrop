import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Text, View, TouchableOpacity, Modal, TextInput, ScrollView, Dimensions } from 'react-native';
import tw from 'twrnc';
import QRCode from 'react-native-qrcode-svg';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width: screenWidth } = Dimensions.get('window');

export default function HomeScreen() {
  const [showQR, setShowQR] = useState(false);
  const [activeCarId, setActiveCarId] = useState(1);
  const [isEditingMileage, setIsEditingMileage] = useState<number | null>(null);
  
  // Mock data for multiple cars
  const [cars, setCars] = useState([
    {
      id: 1,
      make: 'تويوتا كامري',
      year: '2023',
      plate: 'أ ب ج 1234',
      uuid: 'car_uuid_1',
      currentMileage: '14850',
      nextChange: '17500', // Mock next change
      oilProgress: 0.72,
      insuranceOk: true,
      inspectionOk: false,
      licenseOk: true,
    },
    {
      id: 2,
      make: 'هوندا أكورد',
      year: '2020',
      plate: 'س ص ع 9876',
      uuid: 'car_uuid_2',
      currentMileage: '52000',
      nextChange: '55000',
      oilProgress: 0.40,
      insuranceOk: true,
      inspectionOk: true,
      licenseOk: false,
    }
  ]);

  const handleMileageChange = (id: number, val: string) => {
    setCars(cars.map(car => car.id === id ? { ...car, currentMileage: val } : car));
  };

  const size = 180;
  const strokeWidth = 15;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;

  return (
    <SafeAreaView style={tw`flex-1 bg-slate-900`}>
      {/* Header: Right to Left (Welcome, Logo) */}
      <View style={tw`flex-row-reverse justify-between items-center px-6 pt-4 mb-6`}>
        <View style={tw`flex-row-reverse items-center`}>
          <Text style={tw`text-white text-2xl font-bold ml-2`}>أهلاً، أحمد 👋</Text>
        </View>
        <View style={tw`bg-sky-400 p-2 rounded-xl`}>
          <Ionicons name="car-sport" size={28} color="#0f172a" />
        </View>
      </View>

      {/* Swipeable Main Cards */}
      <ScrollView 
        horizontal 
        pagingEnabled 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw`pb-6`}
      >
        {cars.map((car) => {
          const strokeDashoffset = circumference - car.oilProgress * circumference;

          return (
            <View key={car.id} style={{ width: screenWidth, paddingHorizontal: 24 }}>
              <View style={tw`bg-slate-800 p-6 rounded-3xl w-full shadow-lg border border-slate-700 items-center`}>
                
                {/* Car Info */}
                <Text style={tw`text-white text-2xl font-bold mb-1`}>{car.make} - {car.year}</Text>
                <Text style={tw`text-slate-400 text-sm mb-5`}>{car.plate}</Text>

                {/* Reminder Icons (Red/Green) */}
                <View style={tw`flex-row justify-center w-full mb-6`}>
                  <View style={tw`items-center mx-3`}>
                    <Ionicons name="shield-checkmark" size={28} color={car.insuranceOk ? "#22c55e" : "#ef4444"} />
                    <Text style={tw`text-slate-400 text-xs mt-1`}>التأمين</Text>
                  </View>
                  <View style={tw`items-center mx-3`}>
                    <Ionicons name="build" size={28} color={car.inspectionOk ? "#22c55e" : "#ef4444"} />
                    <Text style={tw`text-slate-400 text-xs mt-1`}>الفحص</Text>
                  </View>
                  <View style={tw`items-center mx-3`}>
                    <Ionicons name="document-text" size={28} color={car.licenseOk ? "#22c55e" : "#ef4444"} />
                    <Text style={tw`text-slate-400 text-xs mt-1`}>الرخصة</Text>
                  </View>
                </View>

                {/* Circular Oil Progress using SVG */}
                <View style={tw`items-center justify-center mb-4 relative`}>
                  <Svg width={size} height={size}>
                    <Circle stroke="#334155" fill="none" cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} />
                    <Circle
                      stroke={car.oilProgress < 0.2 ? "#ef4444" : "#38bdf8"}
                      fill="none"
                      cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth}
                      strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round" transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    />
                  </Svg>
                  <View style={tw`absolute items-center justify-center`}>
                    <Text style={tw`text-slate-300 text-xs font-semibold uppercase tracking-widest`}>صلاحية الزيت</Text>
                    <Text style={tw`text-white text-5xl font-bold mt-1`}>{Math.round(car.oilProgress * 100)}%</Text>
                  </View>
                </View>

                {/* Next Change Mileage Indicator */}
                <Text style={tw`text-sky-400 font-bold mb-6`}>
                  التغيير القادم عند: {car.nextChange} كم
                </Text>

                {/* Current Mileage Editable Box */}
                <View style={tw`w-full mb-6`}>
                  <Text style={tw`text-slate-400 text-sm mb-2 text-center`}>المسافة الحالية (كم)</Text>
                  {isEditingMileage === car.id ? (
                    <TextInput
                      style={tw`bg-slate-900 text-white text-center text-xl font-bold py-3 rounded-xl border border-sky-400`}
                      value={car.currentMileage}
                      onChangeText={(val) => handleMileageChange(car.id, val)}
                      keyboardType="numeric"
                      autoFocus
                      onBlur={() => setIsEditingMileage(null)}
                    />
                  ) : (
                    <TouchableOpacity 
                      style={tw`bg-slate-900 py-3 rounded-xl border border-slate-700 flex-row justify-center items-center`}
                      onPress={() => setIsEditingMileage(car.id)}
                    >
                      <Text style={tw`text-white text-xl font-bold mr-2`}>{car.currentMileage}</Text>
                      <Ionicons name="pencil" size={16} color="#64748b" />
                    </TouchableOpacity>
                  )}
                </View>

                {/* Show QR Code Button */}
                <TouchableOpacity 
                  style={tw`bg-sky-400 rounded-full py-4 px-8 w-full items-center`}
                  onPress={() => {
                    setActiveCarId(car.id);
                    setShowQR(true);
                  }}
                >
                  <Text style={tw`text-slate-900 text-lg font-bold flex-row items-center`}>
                    <Ionicons name="qr-code" size={20} color="#0f172a" /> عرض رمز الـ QR
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Slide Indicators */}
      <View style={tw`flex-row justify-center items-center pb-2`}>
        {cars.map((_, index) => (
          <View key={index} style={tw`w-2 h-2 rounded-full bg-slate-600 mx-1`} />
        ))}
        <Text style={tw`text-slate-500 text-xs ml-2`}>اسحب للتبديل</Text>
      </View>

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
                value={`car_uuid_${activeCarId}`}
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

      <StatusBar style="light" />
    </SafeAreaView>
  );
}
