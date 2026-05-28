const rutinas = {
    hombre: {
        bajar: {
            principiante: {
                lunes: [
                    { nombre: "Press de pecho en máquina", img: "h_pecho_maquina.jpg" },
                    { nombre: "Press mancuernas plano", img: "h_pecho_mancuernas_plano.jpg" },
                    { nombre: "Aperturas en máquina", img: "h_aperturas_maquina.jpg" },
                    { nombre: "Elevaciones laterales mancuernas", img: "h_elevaciones_laterales.jpg" }
                ],
                martes: [
                    { nombre: "Jalón al pecho agarre amplio", img: "h_jalon_pecho.jpg" },
                    { nombre: "Remo en polea sentado", img: "h_remo_polea.jpg" },
                    { nombre: "Curl bíceps en barra Z", img: "h_curl_barra_z.jpg" },
                    { nombre: "Curl bíceps en banco Scott", img: "h_curl_scott.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla en multipower", img: "h_sentadilla_multipower.jpg" },
                    { nombre: "Prensa inclinada", img: "h_prensa.jpg" },
                    { nombre: "Curl femoral tumbado", img: "h_curl_femoral.jpg" },
                    { nombre: "Crunch en máquina", img: "h_crunch_maquina.jpg" }
                ],
                jueves: [
                    { nombre: "Press inclinado con mancuernas", img: "h_press_inclinado_mancuernas.jpg" },
                    { nombre: "Fondos en banco", img: "h_fondos_banco.jpg" },
                    { nombre: "Extensión de tríceps en polea", img: "h_triceps_polea.jpg" },
                    { nombre: "Press cerrado en barra", img: "h_press_cerrado.jpg" }
                ],
                viernes: [
                    { nombre: "Caminadora inclinada 25 min", img: "h_caminadora_inclinada.jpg" },
                    { nombre: "Elíptica 15 min", img: "h_eliptica.jpg" },
                    { nombre: "Plancha frontal", img: "h_plancha_frontal.jpg" },
                    { nombre: "Elevaciones de piernas en banco", img: "h_elevaciones_piernas.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Press banca barra", img: "h_press_banca_barra.jpg" },
                    { nombre: "Press inclinado barra", img: "h_press_inclinado_barra.jpg" },
                    { nombre: "Aperturas con mancuernas en banco plano", img: "h_aperturas_mancuernas_plano.jpg" },
                    { nombre: "Press militar con mancuernas", img: "h_press_militar_mancuernas.jpg" }
                ],
                martes: [
                    { nombre: "Dominadas asistidas", img: "h_dominadas_asistidas.jpg" },
                    { nombre: "Remo con barra", img: "h_remo_barra.jpg" },
                    { nombre: "Curl martillo con mancuernas", img: "h_curl_martillo.jpg" },
                    { nombre: "Curl bíceps alterno", img: "h_curl_alterno.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla libre", img: "h_sentadilla_libre.jpg" },
                    { nombre: "Peso muerto rumano", img: "h_peso_muerto_rumano.jpg" },
                    { nombre: "Zancadas con mancuernas", img: "h_zancadas_mancuernas.jpg" },
                    { nombre: "Abdominales en polea", img: "h_abdomen_polea.jpg" }
                ],
                jueves: [
                    { nombre: "Press banca agarre cerrado", img: "h_press_banca_cerrado.jpg" },
                    { nombre: "Fondos en paralelas asistidas", img: "h_fondos_paralelas_asistidas.jpg" },
                    { nombre: "Extensión tríceps con cuerda", img: "h_triceps_cuerda.jpg" },
                    { nombre: "Patada de tríceps con mancuerna", img: "h_patada_triceps.jpg" }
                ],
                viernes: [
                    { nombre: "HIIT en caminadora 20 min", img: "h_hiit_caminadora.jpg" },
                    { nombre: "Bicicleta estática 15 min", img: "h_bici_estatica.jpg" },
                    { nombre: "Plancha lateral", img: "h_plancha_lateral.jpg" },
                    { nombre: "Crunch inverso", img: "h_crunch_inverso.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Press banca pesado", img: "h_press_banca_pesado.jpg" },
                    { nombre: "Press inclinado con barra pesado", img: "h_press_inclinado_pesado.jpg" },
                    { nombre: "Press declinado barra", img: "h_press_declinado.jpg" },
                    { nombre: "Aperturas en polea alta", img: "h_aperturas_polea.jpg" }
                ],
                martes: [
                    { nombre: "Dominadas lastradas", img: "h_dominadas_lastradas.jpg" },
                    { nombre: "Remo T", img: "h_remo_t.jpg" },
                    { nombre: "Remo con mancuerna a una mano", img: "h_remo_mancuerna_una_mano.jpg" },
                    { nombre: "Pull-over con mancuerna", img: "h_pullover_mancuernra.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla profunda pesada", img: "h_sentadilla_profunda_pesada.jpg" },
                    { nombre: "Peso muerto convencional", img: "h_peso_muerto_convencional.jpg" },
                    { nombre: "Prensa pesada", img: "h_prensa_pesada.jpg" },
                    { nombre: "Gemelos de pie en máquina", img: "h_gemelos_maquina.jpg" }
                ],
                jueves: [
                    { nombre: "Press militar barra de pie", img: "h_press_militar_barra.jpg" },
                    { nombre: "Elevaciones laterales pesadas", img: "h_elevaciones_laterales_pesadas.jpg" },
                    { nombre: "Curl bíceps barra recta pesado", img: "h_curl_barra_recta_pesado.jpg" },
                    { nombre: "Fondos en paralelas", img: "h_fondos_paralelas.jpg" }
                ],
                viernes: [
                    { nombre: "HIIT 30 min", img: "h_hiit_30min.jpg" },
                    { nombre: "Sprints en caminadora", img: "h_sprints_caminadora.jpg" },
                    { nombre: "Ab-wheel", img: "h_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "h_plancha_peso.jpg" }
                ]
            }
        },
        subir: {
            principiante: {
                lunes: [
                    { nombre: "Press banca mancuernas", img: "h_press_banca_mancuernas.jpg" },
                    { nombre: "Press inclinado mancuernas", img: "h_press_inclinado_mancuernas.jpg" },
                    { nombre: "Elevaciones frontales", img: "h_elevaciones_frontales.jpg" },
                    { nombre: "Elevaciones laterales", img: "h_elevaciones_laterales.jpg" }
                ],
                martes: [
                    { nombre: "Jalón al pecho", img: "h_jalon_pecho.jpg" },
                    { nombre: "Remo en máquina", img: "h_remo_maquina.jpg" },
                    { nombre: "Curl bíceps en polea", img: "h_curl_polea.jpg" },
                    { nombre: "Curl martillo", img: "h_curl_martillo.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla en multipower", img: "h_sentadilla_multipower.jpg" },
                    { nombre: "Prensa", img: "h_prensa.jpg" },
                    { nombre: "Extensión de cuádriceps", img: "h_extension_cuadriceps.jpg" },
                    { nombre: "Curl femoral", img: "h_curl_femoral.jpg" }
                ],
                jueves: [
                    { nombre: "Press banca barra", img: "h_press_banca_barra.jpg" },
                    { nombre: "Press declinado", img: "h_press_declinado.jpg" },
                    { nombre: "Fondos en banco", img: "h_fondos_banco.jpg" },
                    { nombre: "Tríceps en polea cuerda", img: "h_triceps_cuerda.jpg" }
                ],
                viernes: [
                    { nombre: "Caminadora 20 min", img: "h_caminadora.jpg" },
                    { nombre: "Bicicleta estática 15 min", img: "h_bici_estatica.jpg" },
                    { nombre: "Abdominales básicos", img: "h_abdominales_basicos.jpg" },
                    { nombre: "Plancha", img: "h_plancha_frontal.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Press banca barra pesado moderado", img: "h_press_banca_barra.jpg" },
                    { nombre: "Press inclinado barra", img: "h_press_inclinado_barra.jpg" },
                    { nombre: "Aperturas con mancuernas", img: "h_aperturas_mancuernas_plano.jpg" },
                    { nombre: "Cruces en polea", img: "h_cruces_polea.jpg" }
                ],
                martes: [
                    { nombre: "Dominadas asistidas", img: "h_dominadas_asistidas.jpg" },
                    { nombre: "Remo con barra", img: "h_remo_barra.jpg" },
                    { nombre: "Remo con mancuerna", img: "h_remo_mancuernas.jpg" },
                    { nombre: "Pull-over", img: "h_pullover_mancuernra.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla libre", img: "h_sentadilla_libre.jpg" },
                    { nombre: "Prensa pesada", img: "h_prensa_pesada.jpg" },
                    { nombre: "Peso muerto rumano", img: "h_peso_muerto_rumano.jpg" },
                    { nombre: "Gemelos sentado", img: "h_gemelos_sentado.jpg" }
                ],
                jueves: [
                    { nombre: "Press militar barra", img: "h_press_militar_barra.jpg" },
                    { nombre: "Elevaciones laterales", img: "h_elevaciones_laterales.jpg" },
                    { nombre: "Curl bíceps barra Z", img: "h_curl_barra_z.jpg" },
                    { nombre: "Tríceps francés", img: "h_triceps_frances.jpg" }
                ],
                viernes: [
                    { nombre: "Caminadora 15 min", img: "h_caminadora.jpg" },
                    { nombre: "Bici estática 15 min", img: "h_bici_estatica.jpg" },
                    { nombre: "Plancha lateral", img: "h_plancha_lateral.jpg" },
                    { nombre: "Crunch inverso", img: "h_crunch_inverso.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Press banca pesado", img: "h_press_banca_pesado.jpg" },
                    { nombre: "Press inclinado pesado", img: "h_press_inclinado_pesado.jpg" },
                    { nombre: "Press declinado pesado", img: "h_press_declinado_pesado.jpg" },
                    { nombre: "Cruces en polea pesados", img: "h_cruces_polea_pesado.jpg" }
                ],
                martes: [
                    { nombre: "Dominadas lastradas", img: "h_dominadas_lastradas.jpg" },
                    { nombre: "Remo T", img: "h_remo_t.jpg" },
                    { nombre: "Remo barra pendlay", img: "h_remo_pendlay.jpg" },
                    { nombre: "Pull-over pesado", img: "h_pullover_pesado.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla profunda pesada", img: "h_sentadilla_profunda_pesada.jpg" },
                    { nombre: "Peso muerto convencional", img: "h_peso_muerto_convencional.jpg" },
                    { nombre: "Prensa muy pesada", img: "h_prensa_pesada.jpg" },
                    { nombre: "Gemelos de pie pesado", img: "h_gemelos_maquina.jpg" }
                ],
                jueves: [
                    { nombre: "Press militar de pie", img: "h_press_militar_barra.jpg" },
                    { nombre: "Elevaciones laterales pesadas", img: "h_elevaciones_laterales_pesadas.jpg" },
                    { nombre: "Curl bíceps barra recta pesado", img: "h_curl_barra_recta_pesado.jpg" },
                    { nombre: "Fondos en paralelas lastrados", img: "h_fondos_paralelas_lastrados.jpg" }
                ],
                viernes: [
                    { nombre: "HIIT 25 min", img: "h_hiit_25min.jpg" },
                    { nombre: "Sprints en bici", img: "h_sprints_bici.jpg" },
                    { nombre: "Ab-wheel", img: "h_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "h_plancha_peso.jpg" }
                ]
            }
        },
        mantener: {
            principiante: {
                lunes: [
                    { nombre: "Press pecho máquina", img: "h_pecho_maquina.jpg" },
                    { nombre: "Remo máquina", img: "h_remo_maquina.jpg" },
                    { nombre: "Elevaciones laterales", img: "h_elevaciones_laterales.jpg" },
                    { nombre: "Curl bíceps mancuernas", img: "h_curl_mancuernas.jpg" }
                ],
                martes: [
                    { nombre: "Sentadilla en multipower", img: "h_sentadilla_multipower.jpg" },
                    { nombre: "Prensa ligera", img: "h_prensa_ligera.jpg" },
                    { nombre: "Extensión de cuádriceps", img: "h_extension_cuadriceps.jpg" },
                    { nombre: "Curl femoral", img: "h_curl_femoral.jpg" }
                ],
                miercoles: [
                    { nombre: "Caminadora 20 min", img: "h_caminadora.jpg" },
                    { nombre: "Bici estática 15 min", img: "h_bici_estatica.jpg" },
                    { nombre: "Crunch básico", img: "h_crunch_basico.jpg" },
                    { nombre: "Plancha", img: "h_plancha_frontal.jpg" }
                ],
                jueves: [
                    { nombre: "Press banca mancuernas", img: "h_press_banca_mancuernas.jpg" },
                    { nombre: "Jalón al pecho", img: "h_jalon_pecho.jpg" },
                    { nombre: "Tríceps en polea", img: "h_triceps_polea.jpg" },
                    { nombre: "Curl bíceps barra Z", img: "h_curl_barra_z.jpg" }
                ],
                viernes: [
                    { nombre: "Sentadilla goblet", img: "h_sentadilla_goblet.jpg" },
                    { nombre: "Press militar mancuernas", img: "h_press_militar_mancuernas.jpg" },
                    { nombre: "Remo mancuerna", img: "h_remo_mancuernas.jpg" },
                    { nombre: "Abdominales en banco", img: "h_abdominales_banco.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Press banca barra", img: "h_press_banca_barra.jpg" },
                    { nombre: "Remo barra", img: "h_remo_barra.jpg" },
                    { nombre: "Press militar", img: "h_press_militar_barra.jpg" },
                    { nombre: "Curl bíceps mancuernas", img: "h_curl_mancuernas.jpg" }
                ],
                martes: [
                    { nombre: "Sentadilla libre", img: "h_sentadilla_libre.jpg" },
                    { nombre: "Prensa", img: "h_prensa.jpg" },
                    { nombre: "Peso muerto rumano", img: "h_peso_muerto_rumano.jpg" },
                    { nombre: "Gemelos de pie", img: "h_gemelos_maquina.jpg" }
                ],
                miercoles: [
                    { nombre: "Caminadora 20 min", img: "h_caminadora.jpg" },
                    { nombre: "Elíptica 15 min", img: "h_eliptica.jpg" },
                    { nombre: "Plancha frontal", img: "h_plancha_frontal.jpg" },
                    { nombre: "Crunch inverso", img: "h_crunch_inverso.jpg" }
                ],
                jueves: [
                    { nombre: "Press inclinado barra", img: "h_press_inclinado_barra.jpg" },
                    { nombre: "Jalón tras nuca ligero", img: "h_jalon_tras_nuca.jpg" },
                    { nombre: "Tríceps francés", img: "h_triceps_frances.jpg" },
                    { nombre: "Curl martillo", img: "h_curl_martillo.jpg" }
                ],
                viernes: [
                    { nombre: "Sentadilla goblet", img: "h_sentadilla_goblet.jpg" },
                    { nombre: "Press militar mancuernas", img: "h_press_militar_mancuernas.jpg" },
                    { nombre: "Remo mancuerna", img: "h_remo_mancuernas.jpg" },
                    { nombre: "Ab-wheel", img: "h_ab_wheel.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Press banca pesado", img: "h_press_banca_pesado.jpg" },
                    { nombre: "Remo barra pesado", img: "h_remo_barra_pesado.jpg" },
                    { nombre: "Press militar pesado", img: "h_press_militar_pesado.jpg" },
                    { nombre: "Curl bíceps barra recta", img: "h_curl_barra_recta_pesado.jpg" }
                ],
                martes: [
                    { nombre: "Sentadilla profunda pesada", img: "h_sentadilla_profunda_pesada.jpg" },
                    { nombre: "Peso muerto convencional", img: "h_peso_muerto_convencional.jpg" },
                    { nombre: "Prensa pesada", img: "h_prensa_pesada.jpg" },
                    { nombre: "Gemelos pesado", img: "h_gemelos_maquina.jpg" }
                ],
                miercoles: [
                    { nombre: "HIIT 20 min", img: "h_hiit_20min.jpg" },
                    { nombre: "Bici 20 min", img: "h_bici_estatica.jpg" },
                    { nombre: "Ab-wheel", img: "h_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "h_plancha_peso.jpg" }
                ],
                jueves: [
                    { nombre: "Press inclinado pesado", img: "h_press_inclinado_pesado.jpg" },
                    { nombre: "Dominadas", img: "h_dominadas.jpg" },
                    { nombre: "Fondos en paralelas", img: "h_fondos_paralelas.jpg" },
                    { nombre: "Curl bíceps barra Z", img: "h_curl_barra_z.jpg" }
                ],
                viernes: [
                    { nombre: "Sentadilla frontal", img: "h_sentadilla_frontal.jpg" },
                    { nombre: "Press militar de pie", img: "h_press_militar_barra.jpg" },
                    { nombre: "Remo T", img: "h_remo_t.jpg" },
                    { nombre: "Crunch en polea", img: "h_abdomen_polea.jpg" }
                ]
            }
        }
    },
    mujer: {
        bajar: {
            principiante: {
                lunes: [
                    { nombre: "Puente de glúteo en suelo", img: "m_puente_gluteo_suelo.jpg" },
                    { nombre: "Peso muerto rumano ligero", img: "m_peso_muerto_rumano_ligero.jpg" },
                    { nombre: "Patada de glúteo en máquina", img: "m_patada_gluteo_maquina.jpg" },
                    { nombre: "Abducción en máquina", img: "m_abduccion_maquina.jpg" }
                ],
                martes: [
                    { nombre: "Crunch básico", img: "m_crunch_basico.jpg" },
                    { nombre: "Plancha frontal", img: "m_plancha_frontal.jpg" },
                    { nombre: "Caminadora 20 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici estática 15 min", img: "m_bici_estatica.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla en multipower", img: "m_sentadilla_multipower.jpg" },
                    { nombre: "Prensa ligera", img: "m_prensa_ligera.jpg" },
                    { nombre: "Extensión de cuádriceps", img: "m_extension_cuadriceps.jpg" },
                    { nombre: "Curl femoral", img: "m_curl_femoral.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust en banco", img: "m_hip_thrust_banco.jpg" },
                    { nombre: "Zancadas hacia atrás", img: "m_zancadas_atras.jpg" },
                    { nombre: "Abducción en polea", img: "m_abduccion_polea.jpg" },
                    { nombre: "Elevación de talones (gemelos)", img: "m_gemelos_pie.jpg" }
                ],
                viernes: [
                    { nombre: "Crunch inverso", img: "m_crunch_inverso.jpg" },
                    { nombre: "Plancha lateral", img: "m_plancha_lateral.jpg" },
                    { nombre: "Elíptica 20 min", img: "m_eliptica.jpg" },
                    { nombre: "Caminadora inclinada 15 min", img: "m_caminadora_inclinada.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Hip thrust con barra", img: "m_hip_thrust_barra.jpg" },
                    { nombre: "Peso muerto rumano", img: "m_peso_muerto_rumano.jpg" },
                    { nombre: "Patada de glúteo en polea", img: "m_patada_gluteo_polea.jpg" },
                    { nombre: "Abducción en máquina pesada", img: "m_abduccion_pesada.jpg" }
                ],
                martes: [
                    { nombre: "Crunch en banco inclinado", img: "m_crunch_banco_inclinado.jpg" },
                    { nombre: "Plancha con elevación de pierna", img: "m_plancha_elevacion_pierna.jpg" },
                    { nombre: "Caminadora 25 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici estática 20 min", img: "m_bici_estatica.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla libre", img: "m_sentadilla_libre.jpg" },
                    { nombre: "Prensa", img: "m_prensa.jpg" },
                    { nombre: "Zancadas caminando", img: "m_zancadas_caminando.jpg" },
                    { nombre: "Gemelos en máquina", img: "m_gemelos_maquina.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust pesado", img: "m_hip_thrust_pesado.jpg" },
                    { nombre: "Peso muerto rumano con mancuernas", img: "m_peso_muerto_mancuernas.jpg" },
                    { nombre: "Patada de glúteo en máquina", img: "m_patada_gluteo_maquina.jpg" },
                    { nombre: "Abducción en polea", img: "m_abduccion_polea.jpg" }
                ],
                viernes: [
                    { nombre: "Crunch en polea", img: "m_crunch_polea.jpg" },
                    { nombre: "Plancha lateral con apoyo", img: "m_plancha_lateral_apoyo.jpg" },
                    { nombre: "HIIT suave 15 min", img: "m_hiit_suave.jpg" },
                    { nombre: "Caminadora inclinada 10 min", img: "m_caminadora_inclinada.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Hip thrust pesado con barra", img: "m_hip_thrust_pesado_barra.jpg" },
                    { nombre: "Peso muerto rumano pesado", img: "m_peso_muerto_rumano_pesado.jpg" },
                    { nombre: "Patada de glúteo en polea pesada", img: "m_patada_gluteo_polea_pesada.jpg" },
                    { nombre: "Abducción pesada en máquina", img: "m_abduccion_pesada_maquina.jpg" }
                ],
                martes: [
                    { nombre: "Ab-wheel", img: "m_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "m_plancha_peso.jpg" },
                    { nombre: "HIIT 20 min", img: "m_hiit_20min.jpg" },
                    { nombre: "Bici 20 min", img: "m_bici_estatica.jpg" }
                ],
                miercoles: [
                    { nombre: "Sentadilla profunda", img: "m_sentadilla_profunda.jpg" },
                    { nombre: "Prensa pesada", img: "m_prensa_pesada.jpg" },
                    { nombre: "Zancadas con barra", img: "m_zancadas_barra.jpg" },
                    { nombre: "Gemelos pesados", img: "m_gemelos_pesados.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust con pausa arriba", img: "m_hip_thrust_pausa.jpg" },
                    { nombre: "Peso muerto rumano pesado", img: "m_peso_muerto_rumano_pesado2.jpg" },
                    { nombre: "Patada de glúteo en máquina pesada", img: "m_patada_gluteo_maquina_pesada.jpg" },
                    { nombre: "Abducción en polea pesada", img: "m_abduccion_polea_pesada.jpg" }
                ],
                viernes: [
                    { nombre: "Crunch en polea pesado", img: "m_crunch_polea_pesado.jpg" },
                    { nombre: "Plancha con apoyo inestable", img: "m_plancha_inestable.jpg" },
                    { nombre: "HIIT 25 min", img: "m_hiit_25min.jpg" },
                    { nombre: "Caminadora inclinada 20 min", img: "m_caminadora_inclinada.jpg" }
                ]
            }
        },
        subir: {
            principiante: {
                lunes: [
                    { nombre: "Hip thrust en banco", img: "m_hip_thrust_banco.jpg" },
                    { nombre: "Sentadilla goblet", img: "m_sentadilla_goblet.jpg" },
                    { nombre: "Zancadas con mancuernas", img: "m_zancadas_mancuernas.jpg" },
                    { nombre: "Abducción en máquina", img: "m_abduccion_maquina.jpg" }
                ],
                martes: [
                    { nombre: "Press pecho máquina", img: "m_pecho_maquina.jpg" },
                    { nombre: "Remo máquina", img: "m_remo_maquina.jpg" },
                    { nombre: "Press hombro mancuernas", img: "m_press_hombro_mancuernas.jpg" },
                    { nombre: "Jalón al pecho", img: "m_jalon_pecho.jpg" }
                ],
                miercoles: [
                    { nombre: "Prensa", img: "m_prensa.jpg" },
                    { nombre: "Extensión de cuádriceps", img: "m_extension_cuadriceps.jpg" },
                    { nombre: "Curl femoral", img: "m_curl_femoral.jpg" },
                    { nombre: "Gemelos en máquina", img: "m_gemelos_maquina.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust con mancuernas", img: "m_hip_thrust_mancuernas.jpg" },
                    { nombre: "Peso muerto rumano ligero", img: "m_peso_muerto_rumano_ligero.jpg" },
                    { nombre: "Patada de glúteo en polea", img: "m_patada_gluteo_polea.jpg" },
                    { nombre: "Abducción en polea", img: "m_abduccion_polea.jpg" }
                ],
                viernes: [
                    { nombre: "Crunch básico", img: "m_crunch_basico.jpg" },
                    { nombre: "Plancha frontal", img: "m_plancha_frontal.jpg" },
                    { nombre: "Caminadora 20 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici 15 min", img: "m_bici_estatica.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Hip thrust con barra", img: "m_hip_thrust_barra.jpg" },
                    { nombre: "Sentadilla libre", img: "m_sentadilla_libre.jpg" },
                    { nombre: "Zancadas caminando", img: "m_zancadas_caminando.jpg" },
                    { nombre: "Abducción pesada", img: "m_abduccion_pesada.jpg" }
                ],
                martes: [
                    { nombre: "Press banca mancuernas", img: "m_press_banca_mancuernas.jpg" },
                    { nombre: "Remo con mancuerna", img: "m_remo_mancuernas.jpg" },
                    { nombre: "Press hombro barra", img: "m_press_hombro_barra.jpg" },
                    { nombre: "Jalón al pecho", img: "m_jalon_pecho.jpg" }
                ],
                miercoles: [
                    { nombre: "Prensa pesada", img: "m_prensa_pesada.jpg" },
                    { nombre: "Peso muerto rumano", img: "m_peso_muerto_rumano.jpg" },
                    { nombre: "Curl femoral", img: "m_curl_femoral.jpg" },
                    { nombre: "Gemelos pesados", img: "m_gemelos_pesados.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust pesado", img: "m_hip_thrust_pesado.jpg" },
                    { nombre: "Zancadas con barra", img: "m_zancadas_barra.jpg" },
                    { nombre: "Patada de glúteo máquina", img: "m_patada_gluteo_maquina.jpg" },
                    { nombre: "Abducción en polea", img: "m_abduccion_polea.jpg" }
                ],
                viernes: [
                    { nombre: "Crunch en banco inclinado", img: "m_crunch_banco_inclinado.jpg" },
                    { nombre: "Plancha lateral", img: "m_plancha_lateral.jpg" },
                    { nombre: "Caminadora 25 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici 20 min", img: "m_bici_estatica.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Hip thrust muy pesado", img: "m_hip_thrust_muy_pesado.jpg" },
                    { nombre: "Sentadilla profunda pesada", img: "m_sentadilla_profunda_pesada.jpg" },
                    { nombre: "Zancadas con barra pesada", img: "m_zancadas_barra_pesada.jpg" },
                    { nombre: "Abducción pesada en máquina", img: "m_abduccion_pesada_maquina.jpg" }
                ],
                martes: [
                    { nombre: "Press banca barra pesado", img: "m_press_banca_barra_pesado.jpg" },
                    { nombre: "Remo barra pesado", img: "m_remo_barra_pesado.jpg" },
                    { nombre: "Press hombro pesado", img: "m_press_hombro_pesado.jpg" },
                    { nombre: "Jalón al pecho pesado", img: "m_jalon_pecho_pesado.jpg" }
                ],
                miercoles: [
                    { nombre: "Prensa muy pesada", img: "m_prensa_muy_pesada.jpg" },
                    { nombre: "Peso muerto rumano pesado", img: "m_peso_muerto_rumano_pesado.jpg" },
                    { nombre: "Curl femoral pesado", img: "m_curl_femoral_pesado.jpg" },
                    { nombre: "Gemelos muy pesados", img: "m_gemelos_muy_pesados.jpg" }
                ],
                jueves: [
                    { nombre: "Hip thrust con pausa", img: "m_hip_thrust_pausa.jpg" },
                    { nombre: "Peso muerto rumano pesado", img: "m_peso_muerto_rumano_pesado2.jpg" },
                    { nombre: "Patada de glúteo máquina pesada", img: "m_patada_gluteo_maquina_pesada.jpg" },
                    { nombre: "Abducción en polea pesada", img: "m_abduccion_polea_pesada.jpg" }
                ],
                viernes: [
                    { nombre: "Ab-wheel", img: "m_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "m_plancha_peso.jpg" },
                    { nombre: "HIIT 25 min", img: "m_hiit_25min.jpg" },
                    { nombre: "Caminadora inclinada 20 min", img: "m_caminadora_inclinada.jpg" }
                ]
            }
        },
        mantener: {
            principiante: {
                lunes: [
                    { nombre: "Puente de glúteo", img: "m_puente_gluteo_suelo.jpg" },
                    { nombre: "Sentadilla goblet ligera", img: "m_sentadilla_goblet_ligera.jpg" },
                    { nombre: "Zancadas sin peso", img: "m_zancadas_sin_peso.jpg" },
                    { nombre: "Abducción en máquina ligera", img: "m_abduccion_ligera.jpg" }
                ],
                martes: [
                    { nombre: "Press pecho máquina", img: "m_pecho_maquina.jpg" },
                    { nombre: "Remo máquina", img: "m_remo_maquina.jpg" },
                    { nombre: "Press hombro mancuernas", img: "m_press_hombro_mancuernas.jpg" },
                    { nombre: "Jalón al pecho", img: "m_jalon_pecho.jpg" }
                ],
                miercoles: [
                    { nombre: "Caminadora 20 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici 15 min", img: "m_bici_estatica.jpg" },
                    { nombre: "Crunch básico", img: "m_crunch_basico.jpg" },
                    { nombre: "Plancha frontal", img: "m_plancha_frontal.jpg" }
                ],
                jueves: [
                    { nombre: "Prensa ligera", img: "m_prensa_ligera.jpg" },
                    { nombre: "Extensión cuádriceps", img: "m_extension_cuadriceps.jpg" },
                    { nombre: "Curl femoral", img: "m_curl_femoral.jpg" },
                    { nombre: "Gemelos en máquina", img: "m_gemelos_maquina.jpg" }
                ],
                viernes: [
                    { nombre: "Hip thrust en banco", img: "m_hip_thrust_banco.jpg" },
                    { nombre: "Patada de glúteo en polea", img: "m_patada_gluteo_polea.jpg" },
                    { nombre: "Crunch inverso", img: "m_crunch_inverso.jpg" },
                    { nombre: "Plancha lateral", img: "m_plancha_lateral.jpg" }
                ]
            },
            intermedio: {
                lunes: [
                    { nombre: "Hip thrust con barra", img: "m_hip_thrust_barra.jpg" },
                    { nombre: "Sentadilla libre", img: "m_sentadilla_libre.jpg" },
                    { nombre: "Zancadas caminando", img: "m_zancadas_caminando.jpg" },
                    { nombre: "Abducción en máquina", img: "m_abduccion_maquina.jpg" }
                ],
                martes: [
                    { nombre: "Press banca mancuernas", img: "m_press_banca_mancuernas.jpg" },
                    { nombre: "Remo con mancuerna", img: "m_remo_mancuernas.jpg" },
                    { nombre: "Press hombro barra", img: "m_press_hombro_barra.jpg" },
                    { nombre: "Jalón al pecho", img: "m_jalon_pecho.jpg" }
                ],
                miercoles: [
                    { nombre: "Caminadora 25 min", img: "m_caminadora.jpg" },
                    { nombre: "Bici 20 min", img: "m_bici_estatica.jpg" },
                    { nombre: "Crunch en banco inclinado", img: "m_crunch_banco_inclinado.jpg" },
                    { nombre: "Plancha lateral", img: "m_plancha_lateral.jpg" }
                ],
                jueves: [
                    { nombre: "Prensa", img: "m_prensa.jpg" },
                    { nombre: "Peso muerto rumano", img: "m_peso_muerto_rumano.jpg" },
                    { nombre: "Curl femoral", img: "m_curl_femoral.jpg" },
                    { nombre: "Gemelos en máquina", img: "m_gemelos_maquina.jpg" }
                ],
                viernes: [
                    { nombre: "Hip thrust pesado moderado", img: "m_hip_thrust_pesado_moderado.jpg" },
                    { nombre: "Patada de glúteo en polea", img: "m_patada_gluteo_polea.jpg" },
                    { nombre: "Ab-wheel", img: "m_ab_wheel.jpg" },
                    { nombre: "Plancha con apoyo", img: "m_plancha_apoyo.jpg" }
                ]
            },
            avanzado: {
                lunes: [
                    { nombre: "Hip thrust pesado", img: "m_hip_thrust_pesado.jpg" },
                    { nombre: "Sentadilla profunda", img: "m_sentadilla_profunda.jpg" },
                    { nombre: "Zancadas con barra", img: "m_zancadas_barra.jpg" },
                    { nombre: "Abducción pesada", img: "m_abduccion_pesada.jpg" }
                ],
                martes: [
                    { nombre: "Press banca barra pesado", img: "m_press_banca_barra_pesado.jpg" },
                    { nombre: "Remo barra pesado", img: "m_remo_barra_pesado.jpg" },
                    { nombre: "Press hombro pesado", img: "m_press_hombro_pesado.jpg" },
                    { nombre: "Jalón al pecho pesado", img: "m_jalon_pecho_pesado.jpg" }
                ],
                miercoles: [
                    { nombre: "HIIT 20 min", img: "m_hiit_20min.jpg" },
                    { nombre: "Bici 20 min", img: "m_bici_estatica.jpg" },
                    { nombre: "Ab-wheel", img: "m_ab_wheel.jpg" },
                    { nombre: "Plancha con peso", img: "m_plancha_peso.jpg" }
                ],
                jueves: [
                    { nombre: "Prensa pesada", img: "m_prensa_pesada.jpg" },
                    { nombre: "Peso muerto rumano pesado", img: "m_peso_muerto_rumano_pesado.jpg" },
                    { nombre: "Curl femoral pesado", img: "m_curl_femoral_pesado.jpg" },
                    { nombre: "Gemelos pesados", img: "m_gemelos_pesados.jpg" }
                ],
                viernes: [
                    { nombre: "Hip thrust muy pesado", img: "m_hip_thrust_muy_pesado.jpg" },
                    { nombre: "Patada de glúteo máquina pesada", img: "m_patada_gluteo_maquina_pesada.jpg" },
                    { nombre: "Crunch en polea pesado", img: "m_crunch_polea_pesado.jpg" },
                    { nombre: "Plancha inestable", img: "m_plancha_inestable.jpg" }
                ]
            }
        }
    }
};

const alimentacion = {
    bajar: {
        hombre: {
            desayuno: "Avena con agua o leche descremada, banano y 2 huevos cocidos",
            media: "Manzana o pera",
            almuerzo: "Pechuga a la plancha, arroz integral y ensalada verde",
            merienda: "Yogur natural o frutos secos",
            cena: "Atún en agua o huevo con verduras",
            agua: "2.5 litros diarios"
        },
        mujer: {
            desayuno: "Yogur griego con granola y fresas",
            media: "Fruta pequeña",
            almuerzo: "Pollo o pescado, ensalada y papa cocida",
            merienda: "Nueces",
            cena: "Tortilla de huevo con espinaca",
            agua: "2 litros diarios"
        }
    },
    subir: {
        hombre: {
            desayuno: "Avena con leche, mantequilla de maní y 3 huevos",
            media: "Batido de proteína o sándwich integral",
            almuerzo: "Carne magra o pollo con pasta o arroz",
            merienda: "Frutos secos",
            cena: "Arroz, pollo o atún y aguacate",
            agua: "3 litros diarios"
        },
        mujer: {
            desayuno: "Pan integral con huevo y aguacate",
            media: "Yogur griego con nueces",
            almuerzo: "Pasta con pollo y ensalada",
            merienda: "Batido de proteína o fruta",
            cena: "Arroz con atún y verduras",
            agua: "2.5 litros diarios"
        }
    },
    mantener: {
        hombre: {
            desayuno: "Huevos, pan integral y fruta",
            media: "Yogur o fruta",
            almuerzo: "Pollo, arroz y ensalada",
            merienda: "Frutos secos o yogur",
            cena: "Pescado con verduras",
            agua: "2.5 litros diarios"
        },
        mujer: {
            desayuno: "Avena con fruta y yogur",
            media: "Fruta pequeña",
            almuerzo: "Pollo, ensalada y arroz",
            merienda: "Frutos secos",
            cena: "Tortilla con verduras",
            agua: "2 litros diarios"
        }
    }
};

const mensajes = [
    "¡Tú puedes con todo!",
    "Cada día más fuerte.",
    "No te rindas, vas muy bien.",
    "Tu cuerpo puede, tu mente también.",
    "Hoy es un gran día para entrenar."
];

const suplementos = [
    {
        nombre: "Proteína Whey",
        img: "whey.jpg",
        categoria: "Ganancia muscular",
        beneficios: [
            "Aumenta masa muscular",
            "Mejora la recuperación",
            "Ideal después del entrenamiento"
        ],
        uso: "1 scoop después de entrenar o como reemplazo de comida.",
        precio: "$120.000 COP"
    },
    {
        nombre: "Creatina Monohidratada",
        img: "creatina.jpg",
        categoria: "Fuerza y rendimiento",
        beneficios: [
            "Aumenta fuerza",
            "Mejora rendimiento",
            "Incrementa volumen muscular"
        ],
        uso: "5g diarios, cualquier hora.",
        precio: "$70.000 COP"
    },
    {
        nombre: "Omega 3",
        img: "omega3.jpg",
        categoria: "Salud general",
        beneficios: [
            "Mejora salud cardiovascular",
            "Reduce inflamación",
            "Mejora articulaciones"
        ],
        uso: "1 cápsula después del almuerzo.",
        precio: "$45.000 COP"
    },
    {
        nombre: "Multivitamínico",
        img: "multivitaminico.jpg",
        categoria: "Bienestar",
        beneficios: [
            "Mejora energía",
            "Refuerza sistema inmune",
            "Aporta vitaminas esenciales"
        ],
        uso: "1 cápsula en la mañana.",
        precio: "$35.000 COP"
    },
    {
        nombre: "Pre-entreno",
        img: "preentreno.jpg",
        categoria: "Energía",
        beneficios: [
            "Aumenta energía",
            "Mejora enfoque",
            "Retrasa la fatiga"
        ],
        uso: "1 scoop 20 minutos antes de entrenar.",
        precio: "$95.000 COP"
    }
];

let chartPeso = null;

function normalizarObjetivo(valor) {
    if (!valor) return "";
    const v = valor.toLowerCase();
    if (v.includes("bajar")) return "bajar";
    if (v.includes("subir")) return "subir";
    if (v.includes("mantener")) return "mantener";
    return v;
}

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "0.6s";
            setTimeout(() => loader.style.display = "none", 600);
        }, 800);
    }
    generarMotivacion();
    activarReveal();
    cargarPerfil();
    cargarHistorial();
    cargarProgreso();
    cargarAdmin();
    cargarSuplementos();
    typingEffect();
});

function typingEffect() {
    const texto = "Tu entrenador digital";
    const h1 = document.getElementById("typing");
    if (!h1) return;
    let i = 0;
    const speed = 90;
    function type() {
        if (i < texto.length) {
            h1.innerHTML += texto.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

function generarMotivacion() {
    const el = document.getElementById("mensajeMotivacional");
    if (!el) return;
    const mensaje = mensajes[Math.floor(Math.random() * mensajes.length)];
    el.textContent = mensaje;
}

function activarReveal() {
    const revisar = () => {
        const elementos = document.querySelectorAll(".reveal");
        const altoVentana = window.innerHeight;
        elementos.forEach(el => {
            const top = el.getBoundingClientRect().top;
            if (top < altoVentana - 80) el.classList.add("active");
        });
    };
    revisar();
    window.addEventListener("scroll", revisar);
}

function cargarAlimentacion(sexo, objetivoRaw) {
    const box = document.getElementById("planAlimentacion");
    if (!box) return;
    const objetivo = normalizarObjetivo(objetivoRaw);
    const plan = alimentacion[objetivo]?.[sexo];
    if (!plan) {
        box.innerHTML = "";
        return;
    }
    box.innerHTML = `
        <div class="card">
            <h3>Desayuno</h3>
            <p>${plan.desayuno}</p>
            <h3>Media mañana</h3>
            <p>${plan.media}</p>
            <h3>Almuerzo</h3>
            <p>${plan.almuerzo}</p>
            <h3>Merienda</h3>
            <p>${plan.merienda}</p>
            <h3>Cena</h3>
            <p>${plan.cena}</p>
            <h3>Agua recomendada</h3>
            <p>${plan.agua}</p>
        </div>
    `;
}

document.getElementById("userForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value.trim();
    const sexo = document.getElementById("sexo").value;
    const objetivoRaw = document.getElementById("objetivo").value;
    const objetivo = normalizarObjetivo(objetivoRaw);
    const nivel = document.getElementById("nivel").value;
    const contenedor = document.getElementById("rutina");
    if (!contenedor) return;
    contenedor.innerHTML = "";
    const dias = rutinas[sexo]?.[objetivo]?.[nivel];
    if (!dias) {
        contenedor.innerHTML = "<p>No se encontró una rutina para esa combinación.</p>";
        cargarAlimentacion(sexo, objetivo);
        return;
    }
    for (const dia in dias) {
        const card = document.createElement("div");
        card.className = "card reveal";
        let html = `<h2>${dia}</h2>`;
        dias[dia].forEach(ej => {
            html += `
                <div class="ejercicio">
                    <img src="img/${ej.img}" alt="${ej.nombre}" class="card-img">
                    <h3>${ej.nombre}</h3>
                    <p>4 series x 12 repeticiones</p>
                </div>`;
        });
        card.innerHTML = html;
        contenedor.appendChild(card);
    }
    cargarAlimentacion(sexo, objetivo);
    const ultima = {
        nombre,
        sexo,
        objetivo,
        nivel,
        fecha: new Date().toLocaleString(),
        dias
    };
    localStorage.setItem("ultimaRutina", JSON.stringify(ultima));
    const historial = JSON.parse(localStorage.getItem("historialRutinas") || "[]");
    historial.push(ultima);
    localStorage.setItem("historialRutinas", JSON.stringify(historial));
    cargarPerfil();
    cargarHistorial();
});
function cargarPerfil() {
    const data = localStorage.getItem("ultimaRutina");
    const nombreEl = document.getElementById("perfilNombre");
    const infoEl = document.getElementById("perfilInfo");
    const rutinaEl = document.getElementById("perfilRutina");
    if (!data || !nombreEl || !infoEl || !rutinaEl) return;
    const ultima = JSON.parse(data);
    nombreEl.textContent = `Hola, ${ultima.nombre}`;
    infoEl.textContent = `Objetivo: ${ultima.objetivo} | Nivel: ${ultima.nivel} | Sexo: ${ultima.sexo} | Generada: ${ultima.fecha}`;
    rutinaEl.innerHTML = "";
    for (const dia in ultima.dias) {
        const card = document.createElement("div");
        card.className = "card";
        let html = `<h2>${dia}</h2>`;
        ultima.dias[dia].forEach(ej => {
            html += `
                <div class="ejercicio">
                    <img src="img/${ej.img}" alt="${ej.nombre}" class="card-img">
                    <h3>${ej.nombre}</h3>
                    <p>4 series x 12 repeticiones</p>
                </div>`;
        });
        card.innerHTML = html;
        rutinaEl.appendChild(card);
    }
}

document.getElementById("btnDescargarPDF")?.addEventListener("click", () => {
    const data = localStorage.getItem("ultimaRutina");
    if (!data || !window.jspdf) {
        alert("No hay rutina para exportar.");
        return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const ultima = JSON.parse(data);
    let y = 10;
    doc.setFontSize(16);
    doc.text("GymMasterPro - Rutina personalizada", 10, y);
    y += 10;
    doc.setFontSize(12);
    doc.text(`Nombre: ${ultima.nombre}`, 10, y); y += 6;
    doc.text(`Sexo: ${ultima.sexo}`, 10, y); y += 6;
    doc.text(`Objetivo: ${ultima.objetivo}`, 10, y); y += 6;
    doc.text(`Nivel: ${ultima.nivel}`, 10, y); y += 10;
    for (const dia in ultima.dias) {
        doc.setFontSize(13);
        doc.text(dia, 10, y);
        y += 6;
        doc.setFontSize(11);
        ultima.dias[dia].forEach(ej => {
            if (y > 280) {
                doc.addPage();
                y = 10;
            }
            doc.text(`- ${ej.nombre} (4x12)`, 12, y);
            y += 5;
        });
        y += 4;
    }
    doc.save("rutina_gymmasterpro.pdf");
});

function cargarHistorial() {
    const lista = document.getElementById("listaHistorial");
    if (!lista) return;
    const historial = JSON.parse(localStorage.getItem("historialRutinas") || "[]");
    lista.innerHTML = "";
    if (!historial.length) {
        lista.innerHTML = "<p>No hay rutinas en el historial.</p>";
        return;
    }
    historial.forEach((r, i) => {
        const item = document.createElement("div");
        item.className = "card";
        item.innerHTML = `
            <h3>Rutina #${i + 1}</h3>
            <p><strong>Nombre:</strong> ${r.nombre}</p>
            <p><strong>Sexo:</strong> ${r.sexo}</p>
            <p><strong>Objetivo:</strong> ${r.objetivo}</p>
            <p><strong>Nivel:</strong> ${r.nivel}</p>
            <p><strong>Fecha:</strong> ${r.fecha}</p>
        `;
        lista.appendChild(item);
    });
}

document.getElementById("progresoForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const peso = parseFloat(document.getElementById("peso").value);
    const cintura = parseFloat(document.getElementById("cintura").value);
    const pecho = parseFloat(document.getElementById("pecho").value);
    if (isNaN(peso) || isNaN(cintura) || isNaN(pecho)) return;
    const registro = {
        fecha: new Date().toLocaleString(),
        peso,
        cintura,
        pecho
    };
    const progreso = JSON.parse(localStorage.getItem("progreso") || "[]");
    progreso.push(registro);
    localStorage.setItem("progreso", JSON.stringify(progreso));
    document.getElementById("progresoForm").reset();
    cargarProgreso();
});

function cargarProgreso() {
    const lista = document.getElementById("listaProgreso");
    const canvas = document.getElementById("graficoPeso");
    const progreso = JSON.parse(localStorage.getItem("progreso") || "[]");
    if (lista) {
        lista.innerHTML = "";
        if (!progreso.length) {
            lista.innerHTML = "<li>No hay registros de progreso.</li>";
        } else {
            progreso.forEach(r => {
                const li = document.createElement("li");
                li.textContent = `${r.fecha} | Peso: ${r.peso} kg | Cintura: ${r.cintura} cm | Pecho: ${r.pecho} cm`;
                lista.appendChild(li);
            });
        }
    }
    if (canvas && typeof Chart !== "undefined") {
        const ctx = canvas.getContext("2d");
        const labels = progreso.map(r => r.fecha);
        const datosPeso = progreso.map(r => r.peso);
        if (chartPeso) chartPeso.destroy();
        chartPeso = new Chart(ctx, {
            type: "line",
            data: {
                labels,
                datasets: [{
                    label: "Peso (kg)",
                    data: datosPeso,
                    borderColor: "#6A00FF",
                    backgroundColor: "rgba(106,0,255,0.3)",
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: false }
                }
            }
        });
    }
}
function cargarAdmin() {
    const usuarioEl = document.getElementById("adminUsuario");
    const rutinasEl = document.getElementById("adminRutinas");
    if (!usuarioEl && !rutinasEl) return;
    const usuario = JSON.parse(localStorage.getItem("usuarioRegistrado") || "null");
    if (usuarioEl) {
        usuarioEl.textContent = usuario
            ? `Nombre: ${usuario.nombre} | Correo: ${usuario.correo}`
            : "No hay usuario registrado en este navegador.";
    }
    if (rutinasEl) {
        const historial = JSON.parse(localStorage.getItem("historialRutinas") || "[]");
        rutinasEl.innerHTML = "";
        if (!historial.length) {
            rutinasEl.innerHTML = "<li>No hay rutinas generadas.</li>";
        } else {
            historial.forEach((r, i) => {
                const li = document.createElement("li");
                li.textContent = `#${i + 1} - ${r.nombre} | ${r.objetivo} | ${r.nivel} | ${r.fecha}`;
                rutinasEl.appendChild(li);
            });
        }
    }
}

document.getElementById("registerForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const nombre = document.getElementById("regNombre").value.trim();
    const correo = document.getElementById("regCorreo").value.trim();
    const pass = document.getElementById("regPass").value;
    if (!nombre || !correo || !pass) return;
    const usuario = { nombre, correo, pass };
    localStorage.setItem("usuarioRegistrado", JSON.stringify(usuario));
    alert("Registro exitoso. Ahora puedes iniciar sesión.");
    window.location.href = "login.html";
});

document.getElementById("loginForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const correo = document.getElementById("loginCorreo").value.trim();
    const pass = document.getElementById("loginPass").value;
    const usuario = JSON.parse(localStorage.getItem("usuarioRegistrado") || "null");
    if (!usuario) {
        alert("No hay usuario registrado. Regístrate primero.");
        return;
    }
    if (usuario.correo === correo && usuario.pass === pass) {
        alert("Inicio de sesión exitoso.");
        window.location.href = "index.html";
    } else {
        alert("Correo o contraseña incorrectos.");
    }
});

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".navbar ul");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        const icon = menuBtn.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
    });
}

document.getElementById("btnBorrarRutina")?.addEventListener("click", () => {
    localStorage.removeItem("ultimaRutina");
    const historial = JSON.parse(localStorage.getItem("historialRutinas") || "[]");
    historial.pop();
    localStorage.setItem("historialRutinas", JSON.stringify(historial));
    const contenedor = document.getElementById("rutina");
    if (contenedor) contenedor.innerHTML = "";
    cargarPerfil();
    cargarHistorial();
    alert("La última rutina ha sido eliminada.");
});

function cargarSuplementos() {
    const cont = document.getElementById("listaSuplementos");
    if (!cont) return;
    cont.innerHTML = "";
    suplementos.forEach(s => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <img src="img/${s.img}" class="card-img" alt="${s.nombre}">
            <h3>${s.nombre}</h3>
            <p><strong>Categoría:</strong> ${s.categoria}</p>
            <ul>
                ${s.beneficios.map(b => `<li>${b}</li>`).join("")}
            </ul>
            <p><strong>Uso:</strong> ${s.uso}</p>
            <p class="precio">${s.precio}</p>
            <button class="btnComprar" onclick="verSuplemento('${s.nombre}')">Comprar</button>
        `;
        cont.appendChild(card);
    });
}

function verSuplemento(nombre) {
    const s = suplementos.find(x => x.nombre === nombre);
    if (!s) return;
    const modal = document.getElementById("modalSuplemento");
    const nombreEl = document.getElementById("modalNombre");
    const imgEl = document.getElementById("modalImg");
    const usoEl = document.getElementById("modalUso");
    if (!modal || !nombreEl || !imgEl || !usoEl) return;
    nombreEl.textContent = s.nombre;
    imgEl.src = "img/" + s.img;
    usoEl.textContent = "Cómo se usa: " + s.uso;
    modal.style.display = "block";
}

function cerrarModal() {
    const modal = document.getElementById("modalSuplemento");
    if (!modal) return;
    modal.style.display = "none";
}

