<?php
// MerPro · Instalador de fotos
// Copia a esta carpeta /fotos las fotos de producto que ya están en /assets,
// con los nombres nuevos y ordenadas por marca.
// Se usa UNA sola vez: abrí https://www.merpro.com.ar/fotos/instalar-fotos.php
// y cuando diga "Listo", borrá este archivo del hosting.

header('Content-Type: text/html; charset=utf-8');
set_time_limit(300);

$ORIGEN_URL = 'https://www.merpro.com.ar/assets/';
$CARPETAS_LOCALES = [__DIR__ . '/../assets/', __DIR__ . '/../public/assets/', __DIR__ . '/../dist/assets/'];

$MAPA = [
  'productos/studio/carro-17-negro-1.jpg' => 'carro-cod17-B7wvrMGO.jpg',
  'productos/studio/carro-17-gris-1.jpg' => 'carro-cod17-2-CDekEHDj.jpg',
  'productos/studio/carro-09-negro-1.jpg' => 'carro-cod09-black-B7ryIP4s.jpg',
  'productos/studio/carro-09-gris-1.jpg' => 'carro-cod09-gray-BwVm01yE.jpg',
  'productos/studio/carro-10-negro-1.jpg' => 'carro-cod10-2cajones-2estantes-black-o2zFhVRy.jpg',
  'productos/studio/carro-10-gris-1.jpg' => 'carro-cod10-2cajones-2estantes-gray-0YHu05xB.jpg',
  'productos/studio/carro-12-negro-1.jpg' => 'carro-cod11-2cajones-madera-black-CGHIXW8P.jpg',
  'productos/studio/carro-12-gris-1.jpg' => 'carro-cod11-2cajones-madera-gray-C9CG9OwK.jpg',
  'productos/studio/carro-11-negro-1.jpg' => 'carro-cod12-B58jLWsR.jpg',
  'productos/studio/carro-11-gris-1.jpg' => 'carro-cod12-2-CRD9RUYW.jpg',
  'productos/studio/carro-13-negro-1.jpg' => 'carro-cod13-DT03cHob.jpg',
  'productos/studio/carro-13-gris-1.jpg' => 'carro-cod13-2-CCegGb5E.jpg',
  'productos/studio/carro-14-negro-1.jpg' => 'carro-cod14-black-Dj0X-a7p.jpg',
  'productos/studio/carro-14-gris-1.jpg' => 'carro-cod14-gray-CvBSGzws.jpg',
  'productos/studio/carro-15-negro-1.jpg' => 'carro-cod15-black-Cb7NCWmJ.jpg',
  'productos/studio/carro-15-gris-1.jpg' => 'carro-cod15-gray-DJ3YDs5u.jpg',
  'productos/studio/carro-16-negro-1.jpg' => 'carro-cod16-black-CqB3LHLw.jpg',
  'productos/studio/carro-16-gris-1.jpg' => 'carro-cod16-gray-D2_SmcI7.jpg',
  'productos/studio/carro-2e-negro-1.png' => 'carro-2estaciones-ehqQZaaQ.png',
  'productos/studio/carro-2e-gris-1.png' => 'carro-2estaciones-ehqQZaaQ.png',
  'productos/studio/carro-2em-negro-1.png' => 'carro-2estaciones-madera-negro-Dzk5MXGa.png',
  'productos/studio/carro-2em-gris-1.png' => 'carro-2estaciones-madera-gris-Beayiz37.png',
  'productos/equipamientos/mesa-trabajo-negro-1.jpg' => 'mesa-trabajo-Bcx5wjkP.jpg',
  'productos/equipamientos/mesa-trabajo-gris-1.jpg' => 'mesa-trabajo2-CrOhwym1.jpg',
  'productos/equipamientos/mesa-movil-negro-1.jpg' => 'mesa-movil-CYQNGfkS.jpg',
  'productos/equipamientos/mesa-movil-gris-1.jpg' => 'mesa-movil2-C6uykJwz.jpg',
  'productos/equipamientos/armarios-negro-1.jpg' => 'armarios-YcCPOEH7.jpg',
  'productos/equipamientos/armarios-gris-1.jpg' => 'armarios2-CLw0j64H.jpg',
  'productos/equipamientos/estanteria-negro-1.jpg' => 'estanteria-organizadora-BnyZQy13.jpg',
  'productos/equipamientos/estanteria-gris-1.jpg' => 'estanteria-organizadora2-B9XUgwQf.jpg',
  'productos/equipamientos/silla-negro-1.jpg' => 'silla-detailing-WGzJOnLG.jpg',
  'productos/equipamientos/silla-gris-1.jpg' => 'silla-detailing2-xDi3-t3z.jpg',
  'productos/equipamientos/mesa-comp-negro-1.jpg' => 'mesa-competicion-BHumUIx6.jpg',
  'productos/equipamientos/mesa-comp-gris-1.jpg' => 'mesa-competicion2-BOHhg1Md.jpg',
  'productos/equipamientos/aleron-negro-1.jpg' => 'aleron-estanteria-UgmAa39Q.jpg',
  'productos/equipamientos/aleron-gris-1.jpg' => 'aleron-estanteria2-CAhfqdl1.jpg',
  'productos/equipamientos/cesto-negro-1.jpg' => 'cesto-basura2-CwgmWgya.jpg',
  'productos/equipamientos/cesto-gris-1.jpg' => 'cesto-basura-C1x3Hrel.jpg',
  'productos/equipamientos/leneros-negro-1.jpg' => 'leneros-C1TEO3RP.jpg',
  'productos/equipamientos/leneros-gris-1.jpg' => 'leneros2-DLbG_HYM.jpg',
  'productos/equipamientos/elevador-negro-1.jpg' => 'elevador-motos-BlU6zCFL.jpg',
  'productos/equipamientos/elevador-gris-1.jpg' => 'elevador-motos2-nOAtQkj1.jpg',
  'productos/equipamientos/rampa-motos-negro-1.jpg' => 'rampa-motos-BNQjhNOb.jpg',
  'productos/equipamientos/rampa-motos-gris-1.jpg' => 'rampa-motos2-B5yx3ktg.jpg',
  'productos/equipamientos/caballete-negro-1.jpg' => 'caballete-trasero-DOOpGI5r.jpg',
  'productos/equipamientos/caballete-gris-1.jpg' => 'caballete-trasero2-D7H_3fcD.jpg',
  'productos/equipamientos/caballete-extra-1.jpg' => 'caballete-central-DF2ubksp.jpg',
  'productos/equipamientos/trailer-negro-1.jpg' => 'soporte-trailer-CoGPwlni.jpg',
  'productos/equipamientos/trailer-gris-1.jpg' => 'soporte-trailer2-D_bfxQe-.jpg',
  'productos/racing/rampa-autos-negro-1.png' => 'rampa-autos-DBw9jeFW.png',
  'productos/racing/rampa-autos-gris-1.png' => 'rampa-autos2-C-XBzhvV.png',
  'productos/racing/hilux-unico-1.jpg' => 'racing-hilux-nCfLi6yl.jpg',
  'productos/racing/amarok-unico-1.jpg' => 'racing-amarok-BaK1_Ac9.jpg',
  'productos/racing/ranger-unico-1.jpg' => 'racing-ranger-CFAXwO2H.jpg',
  'productos/racing/frontier-unico-1.jpg' => 'racing-frontier-C5RV2mVe.jpg',
  'productos/racing/s10-unico-1.jpg' => 'racing-s10-5Lknve6I.jpg',
  'productos/racing/starlink-unico-1.jpg' => 'starlink-sopapas-O3bl-sau.jpg',
  'logos/merpro-studio.png' => 'merpro-studio-tw-jtnQL.png',
  'logos/merpro-equipamientos.png' => 'merpro-equipamientos-6QsHbu56.png',
  'logos/merpro-racing.png' => 'merpro-racing-D1EZKvFg.png'
];

$ok = 0; $ya = 0; $err = [];
foreach ($MAPA as $destino => $archivo) {
  $dest = __DIR__ . '/' . $destino;
  if (file_exists($dest) && filesize($dest) > 0) { $ya++; continue; }
  if (!is_dir(dirname($dest))) mkdir(dirname($dest), 0755, true);
  $hecho = false;
  foreach ($CARPETAS_LOCALES as $c) {
    if (is_file($c . $archivo)) { $hecho = copy($c . $archivo, $dest); break; }
  }
  if (!$hecho) {
    $datos = @file_get_contents($ORIGEN_URL . $archivo);
    if ($datos === false && function_exists('curl_init')) {
      $ch = curl_init($ORIGEN_URL . $archivo);
      curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 30]);
      $datos = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
      if ($code != 200) $datos = false;
    }
    if ($datos !== false && strlen($datos) > 0) $hecho = file_put_contents($dest, $datos) !== false;
  }
  if ($hecho) $ok++; else $err[] = $archivo . ' → ' . $destino;
}

echo '<body style="font-family:Arial;max-width:720px;margin:40px auto;line-height:1.5">';
echo '<h2>Fotos de MerPro</h2>';
echo "<p>Copiadas ahora: <b>$ok</b> · Ya estaban: <b>$ya</b> · Con error: <b>" . count($err) . "</b></p>";
if ($err) { echo '<p>No se pudieron copiar:</p><ul><li>' . implode('</li><li>', array_map('htmlspecialchars', $err)) . '</li></ul><p>Volvé a abrir esta página para reintentar.</p>'; }
else { echo '<p style="color:#0a7a2f"><b>Listo.</b> Ya podés borrar este archivo (instalar-fotos.php) del hosting.</p>'; }
echo '</body>';
