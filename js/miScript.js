const ap1 = Vue.createApp({
    data() {
        return {
            nombreUsuario: '',
            testIniciado: false,
            mostrarResultado: false,
            indicePregunta: 0,
            puntos: { A: 0, B: 0, C: 0, D: 0, E: 0 },
            preguntas: [
                {   
                    Image: 'images/fiesta.jpg',
                    texto: "Llegas a una fiesta donde no conoces a casi nadie. ¿Qué haces?",
                    opciones: [
                        { texto: 'Me quedo en una esquina observando a la gente; me gusta captar el "vibe" antes de actuar.', perfil: 'A' },
                        { texto: 'Busco el grupo que se ve más divertido o donde haya algún juego para romper el hielo.', perfil: 'B' },
                        { texto: 'Me siento en un sillón cómodo y espero a que alguien con una conversación interesante se acerque.', perfil: 'C' },
                        { texto: 'Entro con un outfit llamativo o cuento una anécdota rara; me gusta que se note que llegué.', perfil: 'D' }, 
                        { texto: 'Busco al anfitrión para ayudarle con los aperitivos.', perfil: 'E'}   
                    ]
                },
                {
                    Image: 'images/galeria.jpg',
                    texto: "¿Cómo está organizada la galería de tu celular?",
                    opciones: [
                        { texto: 'Llena de paisajes, fotos estéticas y momentos que parecen sacados de una película.', perfil: 'A' },
                        { texto: 'Llena de memes, capturas de pantalla de bromas y fotos movidas de noches divertidas.', perfil: 'B' },
                        { texto: 'Tengo pocas fotos; prefiero guardar los recuerdos en mi memoria (o tengo carpetas muy específicas).', perfil: 'C' },
                        { texto: 'Es un caos de fotos de cosas raras que me encontré en la calle, capturas de arte o cosas abstractas.', perfil: 'D' },
                        { texto: 'Fotos de reuniones familiares, recetas de cocina o mi jardín.', perfil: 'E'}
                    ]
                },
                {
                    Image: 'images/cine.jpg',
                    texto: "Eliges una película para un domingo:",
                    opciones: [
                        { texto: 'Un clásico del cine en blanco y negro o una película independiente con fotografía increíble.', perfil: 'A' },
                        { texto: 'Una de acción o comedia que he visto mil veces y me hace feliz.', perfil: 'B' },
                        { texto: 'Un documental profundo o un drama psicológico que me deje pensando varios días.', perfil: 'C' },
                        { texto: 'Una película de culto rarísima que nadie entiende pero que visualmente es una joya.', perfil: 'D' },
                        { texto: 'Un romance clásico o una película de época con vestuarios y cenas elegantes.', perfil: 'E'}
                    ]
                },
                {
                    Image: 'images/musica.jpg',
                    texto: "¿Qué tipo de música te gusta más?",
                    opciones: [
                        { texto: 'Clásica o jazz.', perfil: 'A' },
                        { texto: 'Pop o rock.', perfil: 'B' },
                        { texto: 'Música instrumental.', perfil: 'C' },
                        { texto: 'Música experimental.', perfil: 'D' },
                        { texto: 'Baladas clásicas o música instrumental suave.', perfil: 'E'}
                    ]
                },
                {
                    Image: 'images/talento.jpg',
                    texto: "¿Cuál es tu mayor talento 'oculto'?",
                    opciones: [
                        { texto: 'Puedo aprender a usar cualquier aparato o juego en cuestión de minutos.', perfil: 'A' },
                        { texto: 'Tengo un ojo clínico para los detalles que los demás pasan por alto.', perfil: 'B' },
                        { texto: 'Escucho muy bien y siempre doy el consejo más profundo (y a veces crudo).', perfil: 'C' },
                        { texto: 'Tengo un sentido del estilo único; puedo hacer que algo "feo" se vea cool.', perfil: 'D' },
                        { texto: 'Tengo un don natural para hacer que cualquier persona se sienta bienvenida y cómoda.', perfil: 'E'}
                    ]   
                },
                {
                    Image: 'images/colores.jpg',
                    texto: "Si fueras un color, ¿cuál serías?",
                    opciones: [
                        { texto: 'Sepia o blanco y negro; atemporal y elegante.', perfil: 'A' },
                        { texto: 'Colores neón o primarios; vibrantes y llenos de energía.', perfil: 'B' },
                        { texto: 'Azul marino o gris Oxford; serio, profundo y confiable.', perfil: 'C' },
                        { texto: 'Un color que ni siquiera tiene nombre todavía o una combinación extraña como verde lima con morado.', perfil: 'D' },
                        { texto: 'Colores pastel.', perfil: 'E'}
                    ]
                },
                {
                    Image: 'images/salidas.jpg',
                    texto: "¿Cuál es tu plan ideal para un sábado por la tarde?",
                    opciones:[
                        {texto: 'Salir a caminar y tomar fotos de arquitectura.', perfil: 'A'},
                        {texto: 'Quedarme en casa y ver alguna serie o pelicula.', perfil:'B'},
                        {texto: 'Salir a una cafeteria con una vista bonita de la cuidad.', perfil:'C'},
                        {texto: 'Ir a una tienda de ropa vintage o una galería de arte moderno.', perfil:'D'},
                        {texto: 'Organizar un café con amigas y sacar las tazas especiales.', perfil:'E'}
                    ]
                }
            ],
            resultadoFinal: { titulo: '', descripcion: '' }
        }
    },
    methods: {
        iniciarTest() {
            if(this.nombreUsuario.length >= 2) this.testIniciado = true;
        },
        seleccionarOpcion(perfil) {
            this.puntos[perfil]++;
            if (this.indicePregunta < this.preguntas.length - 1) {
                this.indicePregunta++;
            } else {
                this.calcularResultado();
            }
        },
        calcularResultado() {
            const maxPuntos = Math.max(this.puntos.A, this.puntos.B, this.puntos.C, this.puntos.D, this.puntos.E);
            
            if (this.puntos.A === maxPuntos) {
                this.resultadoFinal = { Image: 'images/camara.jpg', titulo: "Cámara Vintage", descripcion: "Eres nostálgico y detallista. Valoras la belleza de los momentos y prefieres la calidad sobre la cantidad.La gente te busca cuando quiere una perspectiva diferente de la vida." };
            } else if (this.puntos.B === maxPuntos) {
                this.resultadoFinal = { Image: 'images/consola.jpg', titulo: "Consola de Juegos", descripcion: "Eres pura diversión y buenos recuerdos. Aunque pasen los años, mantienes tu espíritu joven. Eres el amigo que siempre sabe cómo animar a los demás." };
            } else if (this.puntos.C === maxPuntos) {
                this.resultadoFinal = { Image: 'images/libro.jpg', titulo: "Libro sin Portada", descripcion: "Eres una caja de sorpresas. Puede que al principio parezcas reservado, pero quien se toma el tiempo de 'leerte' descubre una historia fascinante y llena de sabiduría." };
            } else if (this.puntos.D === maxPuntos) {
                this.resultadoFinal = { Image: 'images/lamparaPollo.jpg', titulo: "Lámpara Extraña", descripcion: "Eres auténtico y sin filtros. No te da miedo ser diferente y, de hecho, te enorgullece. No eres para todo el mundo, pero para el que tiene buen gusto, eres una pieza invaluable." };
            } else {
                this.resultadoFinal= { Image: 'images/vajilla.jpg', titulo:"Vajilla de Porcelana", descripcion: "Eres una persona que valora la elegancia y la tradición. Tienes un estilo refinado y buscas lo mejor en cada detalle. Eres el alma de las reuniones familiares y siempre sabes cómo hacer sentir especial a los demás." };
            }
            this.mostrarResultado = true;
        },
        reiniciar() {
            this.testIniciado = false;
            this.mostrarResultado = false;
            this.indicePregunta = 0;
            this.puntos = { A: 0, B: 0, C: 0, D: 0, E: 0 };
            this.nombreUsuario = '';
        }
    }
});