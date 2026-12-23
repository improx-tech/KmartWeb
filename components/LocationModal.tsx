'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  MapPin, 
  Crosshair, 
  Check, 
  Home as HomeIcon,
  Briefcase,
  Building,
  AlertCircle,
  Sparkles,
  Loader2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DeliveryMap, DeliveryLocationData, getNearestKMartStore } from './DeliveryMap';
import { getCurrentDeviceLocation, geocodeAddress } from '../lib/geolocation';

export const LocationModal: React.FC = () => {
  const { 
    isLocationOpen, 
    setIsLocationOpen, 
    addAddress, 
    deleteAddress,
    selectedAddress, 
    setSelectedAddress, 
    addresses,
    user
  } = useApp();

  const [addressType, setAddressType] = useState<'Home' | 'Work' | 'Other'>('Home');
  const [fullName, setFullName] = useState(user.name || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [line1, setLine1] = useState('');
  const [line2, setLine2] = useState('');
  const [pincode, setPincode] = useState('413102');
  const [city, setCity] = useState('Baramati');
  const [state, setState] = useState('Maharashtra');
  const [latitude, setLatitude] = useState<number>(
    selectedAddress?.latitude || 18.1433
  );
  const [longitude, setLongitude] = useState<number>(
    selectedAddress?.longitude || 74.5658
  );
  const [isDefault, setIsDefault] = useState(true);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionError, setDetectionError] = useState<string | null>(null);
  const [detectionSuccess, setDetectionSuccess] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [mapDistanceKm, setMapDistanceKm] = useState<number | null>(null);
  const [mapIsDeliverable, setMapIsDeliverable] = useState<boolean>(true);
  const [isGeocoding, setIsGeocoding] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const isMapSelectingRef = useRef<boolean>(false);

  // Debounced forward geocoding: when user types address manually, locate it on the map
  useEffect(() => {
    if (!isLocationOpen) return;
    if (isMapSelectingRef.current) return;

    const cleanLine1 = line1.trim();
    const cleanLine2 = line2.trim();
    const cleanCity = city.trim();
    const cleanPin = pincode.trim();

    // Only geocode if at least 3 characters in address line or area, or a valid 6-digit pincode
    const hasEnoughQuery =
      cleanLine1.length >= 3 || cleanLine2.length >= 3 || cleanPin.length === 6;

    if (!hasEnoughQuery) return;

    const timer = setTimeout(async () => {
      if (isMapSelectingRef.current) return;
      setIsGeocoding(true);
      try {
        const result = await geocodeAddress({
          line1: cleanLine1,
          area: cleanLine2,
          city: cleanCity,
          state: state.trim(),
          pincode: cleanPin,
        });

        if (
          result &&
          typeof result.latitude === 'number' &&
          typeof result.longitude === 'number' &&
          !isNaN(result.latitude) &&
          !isNaN(result.longitude)
        ) {
          setLatitude(result.latitude);
          setLongitude(result.longitude);
          const nearest = getNearestKMartStore(result.latitude, result.longitude);
          setMapDistanceKm(nearest.distanceKm);
          setMapIsDeliverable(nearest.isDeliverable);
        }
      } catch (err) {
        console.warn('Manual address geocoding failed:', err);
      } finally {
        setIsGeocoding(false);
      }
    }, 700);

    return () => clearTimeout(timer);
  }, [line1, line2, city, pincode, state, isLocationOpen]);

  if (!isLocationOpen) return null;

  const handleUseCurrentLocation = async () => {
    isMapSelectingRef.current = true;
    setIsDetecting(true);
    setDetectionError(null);
    setDetectionSuccess(null);

    const result = await getCurrentDeviceLocation();
    setIsDetecting(false);

    if (result.success && result.data) {
      const d = result.data;
      setLine1(d.line1);
      setLine2(d.line2 || '');
      setCity(d.city || 'Pune');
      setState(d.state || 'Maharashtra');
      setPincode(d.pincode || '411001');
      setLatitude(d.latitude);
      setLongitude(d.longitude);
      const nearest = getNearestKMartStore(d.latitude, d.longitude);
      setMapDistanceKm(nearest.distanceKm);
      setMapIsDeliverable(nearest.isDeliverable);
      setDetectionSuccess(`Detected: ${d.line1}, ${d.city} (${d.pincode})`);
    } else {
      setDetectionError(
        result.error || 'Could not retrieve GPS coordinates. Please enter your address or select on the map.'
      );
    }
    setTimeout(() => {
      isMapSelectingRef.current = false;
    }, 1000);
  };

  const handleMapLocationSelect = (loc: DeliveryLocationData) => {
    isMapSelectingRef.current = true;
    // area → line2 (neighbourhood/colony), also pre-fill line1 if empty
    if (!line1) setLine1(loc.area);
    setLine2(loc.area);
    setPincode(loc.pincode);
    setCity(loc.city);
    setLatitude(loc.lat);
    setLongitude(loc.lng);
    setMapDistanceKm(loc.distanceKm);
    setMapIsDeliverable(loc.isDeliverable);
    setTimeout(() => {
      isMapSelectingRef.current = false;
    }, 1000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = fullName.trim();
    const cleanPhoneDigits = phone.replace(/\D/g, '').slice(-10);
    const cleanLine1 = line1.trim();
    const cleanCity = city.trim();
    const cleanPincode = pincode.replace(/\D/g, '');

    if (cleanName.length < 2 || !/^[A-Za-z\s]+$/.test(cleanName)) {
      setFormError('Full name must be at least 2 characters and contain only letters.');
      return;
    }
    if (!/^\d{10}$/.test(cleanPhoneDigits)) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (cleanLine1.length < 4) {
      setFormError('House / Flat / Building address must be at least 4 characters.');
      return;
    }
    if (cleanCity.length < 2) {
      setFormError('Please enter a valid city name.');
      return;
    }
    if (!/^\d{6}$/.test(cleanPincode)) {
      setFormError('Please enter a valid 6-digit pincode.');
      return;
    }

    await addAddress({
      label: addressType,
      fullName: cleanName,
      phone: `+91${cleanPhoneDigits}`,
      line1: cleanLine1,
      line2: line2.trim() || undefined,
      city: cleanCity,
      state: state.trim(),
      pincode: cleanPincode,
      latitude: latitude || 18.5204,
      longitude: longitude || 73.8567,
      isDefault: addresses.length === 0 || isDefault,
    });

    setIsLocationOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-gray-100 relative my-6 text-left animate-modal-in">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/70">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#E11A22]" />
            <h3 className="font-extrabold text-base text-[#0A2540]">
              Select Delivery Location
            </h3>
          </div>
          <button
            onClick={() => setIsLocationOpen(false)}
            className="w-8 h-8 rounded-full hover:bg-gray-200 text-gray-500 flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* GPS Location Button */}
          <div className="space-y-2">
            <button
              onClick={handleUseCurrentLocation}
              disabled={isDetecting}
              className="w-full p-3.5 rounded-xl border-2 border-dashed border-[#E11A22]/50 hover:border-[#E11A22] bg-red-50/40 hover:bg-red-50/80 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-black text-[#E11A22] transition-all cursor-pointer disabled:opacity-60 shadow-xs"
            >
              {isDetecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#E11A22]" />
                  <span>Detecting GPS Coordinates & Reverse Geocoding...</span>
                </>
              ) : (
                <>
                  <Crosshair className="w-4 h-4 text-[#E11A22]" />
                  <span>Use Current Location (GPS)</span>
                </>
              )}
            </button>

            {/* Success Feedback */}
            {detectionSuccess && (
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2 font-medium">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="truncate">{detectionSuccess}</span>
              </div>
            )}

            {/* Error Feedback */}
            {detectionError && (
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-2 font-medium">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-snug">{detectionError}</span>
              </div>
            )}
          </div>

          {/* Saved Addresses */}
          {addresses.length > 0 && (
            <div>
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                Saved Addresses
              </span>

              <div className="space-y-2.5">
                {addresses.map((addr) => {
                  const isSelected = selectedAddress?.id === addr.id;
                  return (
                    <div
                      key={addr.id}
                      className={`p-3.5 rounded-xl border-2 transition-all flex items-start justify-between gap-3 ${
                        isSelected
                          ? 'border-[#E11A22] bg-red-50/20 shadow-xs'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      {/* Clickable area — select + center map */}
                      <div
                        className="flex items-start gap-2.5 flex-1 cursor-pointer"
                        onClick={() => {
                          isMapSelectingRef.current = true;
                          setSelectedAddress(addr);
                          // Center map on this address
                          if (addr.latitude && addr.longitude) {
                            setLatitude(addr.latitude);
                            setLongitude(addr.longitude);
                            const nearest = getNearestKMartStore(addr.latitude, addr.longitude);
                            setMapDistanceKm(nearest.distanceKm);
                            setMapIsDeliverable(nearest.isDeliverable);
                          }
                          // Pre-fill form fields with this address
                          setAddressType((addr.label as any) || 'Home');
                          setFullName(addr.fullName || addr.name || user.name || '');
                          setPhone(addr.phone || user.phone || '');
                          setLine1(addr.line1 || '');
                          setLine2(addr.line2 || '');
                          setCity(addr.city || '');
                          setState(addr.state || 'Maharashtra');
                          setPincode(addr.pincode || '');
                          setTimeout(() => {
                            isMapSelectingRef.current = false;
                          }, 1000);
                        }}
                      >
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0.5 shrink-0 ${
                          isSelected ? 'border-[#E11A22]' : 'border-gray-300'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-[#E11A22]" />}
                        </div>

                        <div className="text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-gray-900">{addr.label}</span>
                            {addr.isDefault && (
                              <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-1.5 rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-gray-600 mt-0.5">
                            {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}
                          </p>
                          <p className="text-gray-400 text-[11px]">
                            {addr.city} - {addr.pincode}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {isSelected && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAddress(addr);
                              setIsLocationOpen(false);
                            }}
                            className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3 h-3" />
                            Deliver Here
                          </button>
                        )}
                        <button
                          type="button"
                          disabled={deletingId === addr.id}
                          onClick={async (e) => {
                            e.stopPropagation();
                            if (!confirm(`Remove "${addr.label}" address?`)) return;
                            setDeletingId(addr.id);
                            await deleteAddress(addr.id);
                            setDeletingId(null);
                          }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-40"
                          title="Delete address"
                        >
                          {deletingId === addr.id ? (
                            <span className="w-3 h-3 border border-gray-400 border-t-transparent rounded-full animate-spin block" />
                          ) : (
                            <X className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Map Loading / Geocoding Indicator */}
          {isGeocoding && (
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0A2540] bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-lg animate-pulse">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-600 shrink-0" />
              <span>Finding typed address on map...</span>
            </div>
          )}

          {/* Interactive Delivery Map */}
          <DeliveryMap
            height="240px"
            initialLat={latitude}
            initialLng={longitude}
            onLocationSelect={handleMapLocationSelect}
          />

          {/* Out of 5km radius notice */}
          {!mapIsDeliverable && mapDistanceKm !== null && mapDistanceKm > 5 && (
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-200 text-xs text-orange-950 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-orange-900">
                  Out of 5km radius ({mapDistanceKm} km away)
                </p>
                <p className="text-orange-800 text-[11px] mt-0.5">
                  You can still save this address! For orders to this location, <strong>you have to pick up your order</strong> at the store counter (Store Pickup • ₹0 delivery fee).
                </p>
              </div>
            </div>
          )}

          {/* Add New Address Form */}
          <form onSubmit={handleSave} className="space-y-3.5 pt-3 border-t border-gray-100">
            <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block">
              Confirm & Save Address
            </span>

            {/* Address Type radio tabs */}
            <div className="flex gap-2">
              {(['Home', 'Work', 'Other'] as const).map((type) => (
                <button
                  type="button"
                  key={type}
                  onClick={() => setAddressType(type)}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all border cursor-pointer ${
                    addressType === type
                      ? 'bg-[#0A2540] text-white border-[#0A2540]'
                      : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  pattern="[A-Za-z\s]{2,80}"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value.replace(/[^a-zA-Z\s]/g, ''))}
                  placeholder="Full name"
                  className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  pattern="[0-9]{10}"
                  value={phone.replace(/\D/g, '').slice(-10)}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="10-digit number"
                  className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                House / Flat / Building No. (Line 1) *
              </label>
              <input
                type="text"
                required
                minLength={4}
                maxLength={160}
                value={line1}
                onChange={(e) => setLine1(e.target.value)}
                placeholder="e.g. Flat 302, Royal Palms or Road Name"
                className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-700 mb-1">
                Area / Colony / Street (Line 2)
              </label>
              <input
                type="text"
                maxLength={120}
                value={line2}
                onChange={(e) => setLine2(e.target.value)}
                placeholder="e.g. Baner Road, Shivajinagar"
                className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">City *</label>
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={60}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1">Pincode *</label>
                <input
                  type="text"
                  inputMode="numeric"
                  required
                  maxLength={6}
                  pattern="[0-9]{6}"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="413102"
                  className="w-full px-3 py-2 text-xs bg-white rounded-lg border border-gray-300 focus:outline-none focus:border-[#E11A22]"
                />
              </div>
            </div>

            {formError && (
              <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#E11A22] hover:bg-[#c8141b] text-white font-bold py-3 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer"
            >
              Save Address & Deliver Here
            </button>
          </form>

        </div>
      </div>
    </div>
  );
};
