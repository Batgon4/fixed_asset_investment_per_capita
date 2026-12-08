var wms_layers = [];

var format_2015_0 = new ol.format.GeoJSON();
var features_2015_0 = format_2015_0.readFeatures(json_2015_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2015_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2015_0.addFeatures(features_2015_0);
var lyr_2015_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2015_0, 
                style: style_2015_0,
                popuplayertitle: '2015',
                interactive: true,
    title: '2015<br />\
    <img src="styles/legend/2015_0_0.png" /> 0 - 0<br />\
    <img src="styles/legend/2015_0_1.png" /> 0 - 82692<br />\
    <img src="styles/legend/2015_0_2.png" /> 82692 - 137071<br />\
    <img src="styles/legend/2015_0_3.png" /> 137071 - 206357<br />\
    <img src="styles/legend/2015_0_4.png" /> 206357 - 341993<br />\
    <img src="styles/legend/2015_0_5.png" /> 341993 - 488892<br />\
    <img src="styles/legend/2015_0_6.png" /> 488892 - 654843<br />\
    <img src="styles/legend/2015_0_7.png" /> 654843 - 2067467<br />' });

lyr_2015_0.setVisible(true);
var layersList = [lyr_2015_0];
lyr_2015_0.set('fieldAliases', {'fid': 'fid', 'name_local': 'name_local', 'flag_pic': 'flag_pic', 'coat_pic': 'coat_pic', 'html_1': 'html_1', 'html': 'html', 'saha_name_local': 'saha_name_local', 'saha_fixed_asset_investment_per_capita_2010': 'saha_fixed_asset_investment_per_capita_2010', 'saha_fixed_asset_investment_per_capita_2015': 'saha_fixed_asset_investment_per_capita_2015', 'saha_fixed_asset_investment_per_capita_2020': 'saha_fixed_asset_investment_per_capita_2020', });
lyr_2015_0.set('fieldImages', {'fid': 'TextEdit', 'name_local': 'TextEdit', 'flag_pic': 'TextEdit', 'coat_pic': 'TextEdit', 'html_1': 'TextEdit', 'html': '', 'saha_name_local': 'TextEdit', 'saha_fixed_asset_investment_per_capita_2010': 'Range', 'saha_fixed_asset_investment_per_capita_2015': 'Range', 'saha_fixed_asset_investment_per_capita_2020': 'Range', });
lyr_2015_0.set('fieldLabels', {'fid': 'hidden field', 'name_local': 'hidden field', 'flag_pic': 'hidden field', 'coat_pic': 'hidden field', 'html_1': 'hidden field', 'html': 'no label', 'saha_name_local': 'hidden field', 'saha_fixed_asset_investment_per_capita_2010': 'hidden field', 'saha_fixed_asset_investment_per_capita_2015': 'hidden field', 'saha_fixed_asset_investment_per_capita_2020': 'hidden field', });
lyr_2015_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});