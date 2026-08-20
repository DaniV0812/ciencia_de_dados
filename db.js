const db = {
  cursos: [
    {
      id: 1,
      nome: "Medicina",
      modalidade: "Presencial - Bacharelado (Integral, Ponta Grossa)",
      salariosAtuais: [
        {
          cargo: "Médico (média nacional de mercado)",
          salario: 13000,
          referencia: "Estimativa de mercado 2025 - valor aproximado, não consta nos dados do vestibular"
        },
        {
          cargo: "Médico plantonista (plantão 12h)",
          salario: 1800,
          referencia: "Estimativa por plantão 2025 - valor aproximado, não consta nos dados do vestibular"
        },
        {
          cargo: "Médico especialista (após residência)",
          salario: 20000,
          referencia: "Estimativa de mercado 2025 - valor aproximado, não consta nos dados do vestibular"
        }
      ],
      cotas: [
        {
          ano: "2016",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 15,
              candidatos: 2867,
              notaMinima: 5868
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 526,
              notaMinima: 5142
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: null,
              candidatos: null,
              notaMinima: 4499
            },
            {
              tipo: "Negros",
              vagas: 3,
              candidatos: 27,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 3420,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2017",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 15,
              candidatos: 2574,
              notaMinima: 5484
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 482,
              notaMinima: 4971
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: null,
              candidatos: null,
              notaMinima: 4400
            },
            {
              tipo: "Negros",
              vagas: 3,
              candidatos: 32,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 3088,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2018",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 8,
              candidatos: 1572,
              notaMinima: 5784
            },
            {
              tipo: "Escola Pública",
              vagas: 6,
              candidatos: 491,
              notaMinima: 5224
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: null,
              candidatos: null,
              notaMinima: 4857
            },
            {
              tipo: "Negros",
              vagas: 1,
              candidatos: 30,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 2093,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2019",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 8,
              candidatos: 1414,
              notaMinima: 5784
            },
            {
              tipo: "Escola Pública",
              vagas: 6,
              candidatos: 477,
              notaMinima: 5224
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: null,
              candidatos: null,
              notaMinima: 4857
            },
            {
              tipo: "Negros",
              vagas: 1,
              candidatos: 32,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 1923,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2020",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 15,
              candidatos: 3673,
              notaMinima: 5910
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 1013,
              notaMinima: 5206
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 59,
              notaMinima: 4397
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 4745,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2021_primavera",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 6,
              candidatos: 1047,
              notaMinima: 6160
            },
            {
              tipo: "Escola Pública",
              vagas: 7,
              candidatos: 756,
              notaMinima: 5587
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 2,
              candidatos: 55,
              notaMinima: 4177
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 1858,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2022",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 11,
              candidatos: 1403,
              notaMinima: 5857
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 593,
              notaMinima: 5139
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 39,
              notaMinima: 4185
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 48,
              notaMinima: 5151
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 22,
              notaMinima: 4210
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 2105,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2023",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 11,
              candidatos: 1884,
              notaMinima: 6312
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 662,
              notaMinima: 5514
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 50,
              notaMinima: 4032
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 83,
              notaMinima: 5965
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 47,
              notaMinima: 5667
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 2726,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2024",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 14,
              candidatos: 1814,
              notaMinima: 6118
            },
            {
              tipo: "Escola Pública",
              vagas: 5,
              candidatos: 610,
              notaMinima: 5789
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 4,
              candidatos: 57,
              notaMinima: 4363
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 86,
              notaMinima: 5285
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 79,
              notaMinima: 5380
            },
            {
              tipo: "Total",
              vagas: 27,
              candidatos: 2646,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2025",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 14,
              candidatos: 2182,
              notaMinima: 6352
            },
            {
              tipo: "Escola Pública",
              vagas: 5,
              candidatos: 634,
              notaMinima: 5975
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 4,
              candidatos: 63,
              notaMinima: 4624
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 124,
              notaMinima: 5736
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 95,
              notaMinima: 5933
            },
            {
              tipo: "Total",
              vagas: 27,
              candidatos: 3098,
              notaMinima: null
            }
          ]
        }
      ],
      analise: "Curso mais concorrido da UEPG em todas as edições analisadas (2016-2025), com relação candidato/vaga total variando na casa de dezenas e as maiores notas mínimas de corte de todos os cursos. A ampla concorrência (universal) apresenta consistentemente a nota de corte mais alta, enquanto as cotas de escola pública e negros reduzem sensivelmente a nota necessária."
    },
    {
      id: 2,
      nome: "Enfermagem",
      modalidade: "Presencial - Bacharelado (Integral, Ponta Grossa)",
      salariosAtuais: [
        {
          cargo: "Enfermeiro (piso nacional)",
          salario: 4750,
          referencia: "Piso salarial da enfermagem - Lei 14.434/2022 (enfermeiro, 44h)"
        },
        {
          cargo: "Técnico de enfermagem (piso nacional)",
          salario: 3325,
          referencia: "Piso salarial da enfermagem - Lei 14.434/2022 (70% do piso do enfermeiro)"
        },
        {
          cargo: "Auxiliar de enfermagem (piso nacional)",
          salario: 2375,
          referencia: "Piso salarial da enfermagem - Lei 14.434/2022 (50% do piso do enfermeiro)"
        }
      ],
      cotas: [
        {
          ano: "2016",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 8,
              candidatos: 113,
              notaMinima: 3584
            },
            {
              tipo: "Escola Pública",
              vagas: 6,
              candidatos: 104,
              notaMinima: 2611
            },
            {
              tipo: "Negros",
              vagas: 1,
              candidatos: 5,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 222,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2017",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 7,
              candidatos: 122,
              notaMinima: 3142
            },
            {
              tipo: "Escola Pública",
              vagas: 2,
              candidatos: 112,
              notaMinima: 2925
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: null,
              candidatos: null,
              notaMinima: 2457
            },
            {
              tipo: "Negros",
              vagas: 6,
              candidatos: 4,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 238,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2018",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 11,
              candidatos: 171,
              notaMinima: 3485
            },
            {
              tipo: "Escola Pública",
              vagas: 9,
              candidatos: 136,
              notaMinima: 3052
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 4,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 22,
              candidatos: 311,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2019",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 8,
              candidatos: 160,
              notaMinima: 3485
            },
            {
              tipo: "Escola Pública",
              vagas: 1,
              candidatos: 131,
              notaMinima: 3052
            },
            {
              tipo: "Negros",
              vagas: 6,
              candidatos: 10,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 301,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2020",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 15,
              candidatos: 131,
              notaMinima: 3059
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 78,
              notaMinima: 2590
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 10,
              notaMinima: 1919
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 219,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2021_primavera",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 7,
              candidatos: 83,
              notaMinima: 3739
            },
            {
              tipo: "Escola Pública",
              vagas: 6,
              candidatos: 99,
              notaMinima: 3204
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 2,
              candidatos: 7,
              notaMinima: 2331
            },
            {
              tipo: "Total",
              vagas: 15,
              candidatos: 189,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2022",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 11,
              candidatos: 68,
              notaMinima: 3304
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 65,
              notaMinima: 2762
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 5,
              notaMinima: 2146
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 2,
              notaMinima: 1381
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 1,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 141,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2023",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 11,
              candidatos: 67,
              notaMinima: 3426
            },
            {
              tipo: "Escola Pública",
              vagas: 12,
              candidatos: 81,
              notaMinima: 2692
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 3,
              candidatos: 1,
              notaMinima: 2184
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 5,
              notaMinima: 1878
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 6,
              notaMinima: null
            },
            {
              tipo: "Total",
              vagas: 30,
              candidatos: 160,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2024",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 14,
              candidatos: 68,
              notaMinima: 3414
            },
            {
              tipo: "Escola Pública",
              vagas: 5,
              candidatos: 82,
              notaMinima: 3282
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 4,
              candidatos: 2,
              notaMinima: 2661
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 8,
              notaMinima: 2722
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 6,
              notaMinima: 1316
            },
            {
              tipo: "Total",
              vagas: 27,
              candidatos: 166,
              notaMinima: null
            }
          ]
        },
        {
          ano: "2025",
          local: "Ponta Grossa",
          turno: "Integral",
          tipoCota: [
            {
              tipo: "Universal",
              vagas: 14,
              candidatos: 54,
              notaMinima: 3430
            },
            {
              tipo: "Escola Pública",
              vagas: 5,
              candidatos: 62,
              notaMinima: 3213
            },
            {
              tipo: "Escola Pública - Negros",
              vagas: 4,
              candidatos: 7,
              notaMinima: 2348
            },
            {
              tipo: "Negros",
              vagas: 2,
              candidatos: 3,
              notaMinima: 2988
            },
            {
              tipo: "PcD",
              vagas: 2,
              candidatos: 1,
              notaMinima: 3433
            },
            {
              tipo: "Total",
              vagas: 27,
              candidatos: 127,
              notaMinima: null
            }
          ]
        }
      ],
      analise: "Concorrência moderada e estável ao longo de 2016-2025, bem abaixo de Medicina tanto em relação candidato/vaga quanto em nota mínima de corte. As modalidades de cota (escola pública, negros e PcD) costumam apresentar notas de corte bastante inferiores à ampla concorrência, e em alguns anos algumas cotas ficam com procura menor que o número de vagas."
    }
  ]
};

if (typeof window !== "undefined") window.db = db;
