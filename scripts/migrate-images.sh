#!/usr/bin/env bash
set -euo pipefail

SOURCE_ROOT="${1:?Indica la ruta del proyecto PHP original}"
TARGET_ROOT="${2:-public/assets}"
CWEBP="/Applications/XAMPP/xamppfiles/bin/cwebp"

mkdir -p "$TARGET_ROOT/brand" "$TARGET_ROOT/site" "$TARGET_ROOT/projects"

convert_image() {
  local input="$1"
  local output="$2"
  mkdir -p "$(dirname "$output")"
  "$CWEBP" -quiet -mt -q 76 -resize 1920 0 "$input" -o "$output"
}

convert_image "$SOURCE_ROOT/images/logoPrincipalH.png" "$TARGET_ROOT/brand/logo-dark.webp"
convert_image "$SOURCE_ROOT/images/logoPrincipal.png" "$TARGET_ROOT/brand/logo-light.webp"
convert_image "$SOURCE_ROOT/images/isotipodark.png" "$TARGET_ROOT/brand/isotipo-dark.webp"
convert_image "$SOURCE_ROOT/images/img-portada1.jpg" "$TARGET_ROOT/site/hero-1.webp"
convert_image "$SOURCE_ROOT/images/img-portada2.jpg" "$TARGET_ROOT/site/hero-2.webp"
convert_image "$SOURCE_ROOT/images/ResidencialA1.jpg" "$TARGET_ROOT/site/hero-3.webp"
convert_image "$SOURCE_ROOT/images/imgFondo1.jpg" "$TARGET_ROOT/site/experience.webp"
convert_image "$SOURCE_ROOT/images/img1Seccion.jpg" "$TARGET_ROOT/site/story.webp"
convert_image "$SOURCE_ROOT/images/carcte6.jpg" "$TARGET_ROOT/site/detail.webp"
convert_image "$SOURCE_ROOT/images/construcciones1.jpg" "$TARGET_ROOT/site/philosophy.webp"
convert_image "$SOURCE_ROOT/images/img6proyectos.jpg" "$TARGET_ROOT/site/projects-1.webp"
convert_image "$SOURCE_ROOT/images/img8proyectos.jpg" "$TARGET_ROOT/site/projects-2.webp"
convert_image "$SOURCE_ROOT/images/img5proyectos.jpg" "$TARGET_ROOT/site/projects-3.webp"

for project_dir in "$SOURCE_ROOT"/imagenes/{120,121,123,124,125,126,127,128,129,130,131,132,133,134,135,137}_*; do
  [ -d "$project_dir" ] || continue
  project_id="$(basename "$project_dir" | cut -d_ -f1)"
  output_dir="$TARGET_ROOT/projects/$project_id"
  mkdir -p "$output_dir/gallery"
  cover="$(find "$project_dir" -type f -path '*/portada/*' | sort | sed -n '1p')"
  if [ -z "$cover" ]; then cover="$(find "$project_dir" -maxdepth 1 -type f -iname 'portada.*' | sed -n '1p')"; fi
  [ -n "$cover" ] && convert_image "$cover" "$output_dir/cover.webp"
  index=1
  while IFS= read -r image; do
    printf -v filename '%02d.webp' "$index"
    convert_image "$image" "$output_dir/gallery/$filename"
    index=$((index + 1))
  done < <(find "$project_dir" -type f -path '*/adicionales/*' | sort -V)
done

# El proyecto 134 guarda sus imágenes adicionales en la carpeta histórica global.
index=1
while IFS= read -r image; do
  printf -v filename '%02d.webp' "$index"
  convert_image "$image" "$TARGET_ROOT/projects/134/gallery/$filename"
  index=$((index + 1))
done < <(find "$SOURCE_ROOT/imagenes/adicionales" -type f -name '134_*' | sort -V)

# Las fotos originales del proyecto 125 vienen giradas en los píxeles (sin EXIF de orientación).
# Se rotan 90° en sentido horario antes de convertirlas.
rotate_and_convert() {
  local tmp
  tmp="$(mktemp -t vacoi-rot).jpg"
  cp "$1" "$tmp"
  sips -r 90 "$tmp" >/dev/null
  convert_image "$tmp" "$2"
  rm -f "$tmp"
}
P125_SRC="$SOURCE_ROOT/imagenes/125_Cima_30_Campestre"
rotate_and_convert "$P125_SRC/portada.jpg" "$TARGET_ROOT/projects/125/cover.webp"
for pair in 01:8 02:9 03:10 04:11 05:12 06:14 07:16 08:17 09:18 10:19 11:20 12:21 13:22 14:23 23:38; do
  rotate_and_convert "$P125_SRC/adicionales/125_proyecto_${pair#*:}.jpg" "$TARGET_ROOT/projects/125/gallery/${pair%%:*}.webp"
done
