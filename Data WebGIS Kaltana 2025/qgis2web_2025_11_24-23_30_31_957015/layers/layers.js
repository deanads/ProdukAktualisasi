var wms_layers = [];


        var lyr_GoogleSattelite_0 = new ol.layer.Tile({
            'title': 'Google Sattelite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_KaltanaKabupatenBantulTahun2025_1 = new ol.format.GeoJSON();
var features_KaltanaKabupatenBantulTahun2025_1 = format_KaltanaKabupatenBantulTahun2025_1.readFeatures(json_KaltanaKabupatenBantulTahun2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_KaltanaKabupatenBantulTahun2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KaltanaKabupatenBantulTahun2025_1.addFeatures(features_KaltanaKabupatenBantulTahun2025_1);
var lyr_KaltanaKabupatenBantulTahun2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KaltanaKabupatenBantulTahun2025_1, 
                style: style_KaltanaKabupatenBantulTahun2025_1,
                popuplayertitle: 'Kaltana Kabupaten Bantul Tahun 2025',
                interactive: true,
    title: 'Kaltana Kabupaten Bantul Tahun 2025<br />\
    <img src="styles/legend/KaltanaKabupatenBantulTahun2025_1_0.png" /> Sudah Kaltana<br />\
    <img src="styles/legend/KaltanaKabupatenBantulTahun2025_1_1.png" /> Belum Kaltana<br />' });

lyr_GoogleSattelite_0.setVisible(true);lyr_KaltanaKabupatenBantulTahun2025_1.setVisible(true);
var layersList = [lyr_GoogleSattelite_0,lyr_KaltanaKabupatenBantulTahun2025_1];
lyr_KaltanaKabupatenBantulTahun2025_1.set('fieldAliases', {'Provinsi': 'Provinsi', 'Kabupaten': 'Kabupaten', 'Kapanewon': 'Kapanewon', 'Kalurahan': 'Kalurahan', 'Luas Km2': 'Luas Km2', 'Longitude': 'Longitude', 'Latitude': 'Latitude', 'Kaltana': 'Kaltana', 'Tahun': 'Tahun', 'Pendanaan': 'Pendanaan', 'Status PKD': 'Status PKD', 'Nilai PKD': 'Nilai PKD', 'Kelas': 'Kelas', 'FPRB Kalur': 'FPRB Kalur', 'No SK FPRB': 'No SK FPRB', 'Tanggal SK': 'Tanggal SK', 'Dok RPB': 'Dok RPB', 'Link': 'Link', 'CP': 'CP', 'Whatsapp': 'Whatsapp', 'Keterangan': 'Keterangan', });
lyr_KaltanaKabupatenBantulTahun2025_1.set('fieldImages', {'Provinsi': 'TextEdit', 'Kabupaten': 'TextEdit', 'Kapanewon': 'TextEdit', 'Kalurahan': 'TextEdit', 'Luas Km2': 'TextEdit', 'Longitude': 'TextEdit', 'Latitude': 'TextEdit', 'Kaltana': 'TextEdit', 'Tahun': 'TextEdit', 'Pendanaan': 'TextEdit', 'Status PKD': 'TextEdit', 'Nilai PKD': 'TextEdit', 'Kelas': 'TextEdit', 'FPRB Kalur': 'TextEdit', 'No SK FPRB': 'TextEdit', 'Tanggal SK': 'DateTime', 'Dok RPB': 'TextEdit', 'Link': 'TextEdit', 'CP': 'TextEdit', 'Whatsapp': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_KaltanaKabupatenBantulTahun2025_1.set('fieldLabels', {'Provinsi': 'inline label - visible with data', 'Kabupaten': 'inline label - visible with data', 'Kapanewon': 'inline label - visible with data', 'Kalurahan': 'inline label - visible with data', 'Luas Km2': 'inline label - visible with data', 'Longitude': 'hidden field', 'Latitude': 'hidden field', 'Kaltana': 'inline label - visible with data', 'Tahun': 'inline label - visible with data', 'Pendanaan': 'inline label - visible with data', 'Status PKD': 'inline label - visible with data', 'Nilai PKD': 'inline label - visible with data', 'Kelas': 'inline label - visible with data', 'FPRB Kalur': 'inline label - visible with data', 'No SK FPRB': 'inline label - visible with data', 'Tanggal SK': 'inline label - visible with data', 'Dok RPB': 'inline label - visible with data', 'Link': 'inline label - visible with data', 'CP': 'inline label - visible with data', 'Whatsapp': 'inline label - visible with data', 'Keterangan': 'inline label - visible with data', });
lyr_KaltanaKabupatenBantulTahun2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});