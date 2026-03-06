# Juego de la Vida - Células

Una implementación visual del clásico "Juego de la Vida" de John Conway, con células de colores vibrantes y formas orgánicas.

## ¿Qué es el Juego de la Vida?

El Juego de la Vida es un autómata celular creado por el matemático John Conway en 1970. No es un juego en el sentido tradicional, sino una simulación que evoluciona según reglas simples, creando patrones complejos y fascinantes.

## Reglas del Juego

El juego se desarrolla en una grilla bidimensional donde cada célula puede estar viva o muerta. En cada generación, el estado de cada célula cambia según estas reglas:

### 1. Supervivencia
Una célula viva con **2 o 3 vecinos vivos** sobrevive a la siguiente generación.

### 2. Muerte por Soledad
Una célula viva con **menos de 2 vecinos vivos** muere por soledad.

### 3. Muerte por Sobrepoblación
Una célula viva con **más de 3 vecinos vivos** muere por sobrepoblación.

### 4. Nacimiento
Una célula muerta con **exactamente 3 vecinos vivos** se convierte en una célula viva (nace).

### Vecinos
Los vecinos de una célula son las 8 células que la rodean (horizontal, vertical y diagonalmente).

## Cómo Usar la Aplicación

1. **Configurar la Grilla**: Ajusta el ancho y alto de la grilla y presiona "Crear Grilla"

2. **Colocar Células**: Haz clic en las celdas para activar/desactivar células vivas

3. **Iniciar Simulación**: Presiona "Iniciar" para comenzar la evolución automática

4. **Pausar**: Presiona "Pausar" para detener temporalmente la simulación

5. **Limpiar**: Elimina todas las células de la grilla

6. **Aleatorio**: Genera un patrón aleatorio de células

7. **Velocidad**: Ajusta el control deslizante para cambiar la velocidad de la simulación

## Indicadores

- **Estado**: Muestra si la simulación está CORRIENDO (verde), PAUSADA (naranja) o DETENIDA (gris)
- **Generación**: Contador que muestra cuántas generaciones han transcurrido

## Patrones Interesantes

Prueba crear estos patrones clásicos:

- **Bloque**: 2x2 células (estático)
- **Oscilador**: 3 células en línea horizontal (oscila)
- **Planeador**: Patrón que se mueve diagonalmente
- **Nave espacial**: Patrones que se desplazan por la grilla

## Tecnologías

- HTML5 Canvas para renderizado
- JavaScript vanilla
- CSS3 para estilos y animaciones

---

Abre `index.html` en tu navegador para comenzar a jugar.
