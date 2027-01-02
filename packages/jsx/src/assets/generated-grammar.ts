export const jsonGrammar = {
    "startType": "ElementPretextRoot",
    "refs": {
        "XMLText": {
            "type": "text"
        },
        "ElementWebWorkSource": {
            "type": "element",
            "name": "webwork",
            "attributes": {
                "source": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "seed": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementWebWorkAuthored": {
            "type": "element",
            "name": "webwork",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "seed": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "copy": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementHintWW"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementPgCode"
                },
                {
                    "ref": "ElementSolutionWW"
                },
                {
                    "ref": "ElementStatementExerciseWW"
                },
                {
                    "ref": "ElementTaskWW"
                },
                {
                    "ref": "ElementWWDescription"
                },
                {
                    "ref": "ElementWWMacros"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementWWMacros": {
            "type": "element",
            "name": "pg-macros",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementMacroFile"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementMacroFile": {
            "type": "element",
            "name": "macro-file",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementWWDescription": {
            "type": "element",
            "name": "description",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSimpleLine"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTrademark": {
            "type": "element",
            "name": "trademark",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTimes": {
            "type": "element",
            "name": "times",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSwungdash": {
            "type": "element",
            "name": "swungdash",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSolidus": {
            "type": "element",
            "name": "solidus",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSimpleLine": {
            "type": "element",
            "name": "line",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementServicemark": {
            "type": "element",
            "name": "servicemark",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSectionMark": {
            "type": "element",
            "name": "section-mark",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementRsq": {
            "type": "element",
            "name": "rsq",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementRq": {
            "type": "element",
            "name": "rq",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementRegistered": {
            "type": "element",
            "name": "registered",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementRdblbracket": {
            "type": "element",
            "name": "rdblbracket",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementRangle": {
            "type": "element",
            "name": "rangle",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPrime": {
            "type": "element",
            "name": "prime",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPlusminus": {
            "type": "element",
            "name": "plusminus",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPilcrow": {
            "type": "element",
            "name": "pilcrow",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPhonomark": {
            "type": "element",
            "name": "phonomark",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPermille": {
            "type": "element",
            "name": "permille",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementObelus": {
            "type": "element",
            "name": "obelus",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementNdash": {
            "type": "element",
            "name": "ndash",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementNbsp": {
            "type": "element",
            "name": "nbsp",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMinus": {
            "type": "element",
            "name": "minus",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMidpoint": {
            "type": "element",
            "name": "midpoint",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMdash": {
            "type": "element",
            "name": "mdash",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLsq": {
            "type": "element",
            "name": "lsq",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLq": {
            "type": "element",
            "name": "lq",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLdblbracket": {
            "type": "element",
            "name": "ldblbracket",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLangle": {
            "type": "element",
            "name": "langle",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementKbd": {
            "type": "element",
            "name": "kbd",
            "attributes": {
                "name": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementIcon": {
            "type": "element",
            "name": "icon",
            "attributes": {
                "name": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementEllipsis": {
            "type": "element",
            "name": "ellipsis",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDegree": {
            "type": "element",
            "name": "degree",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDblprime": {
            "type": "element",
            "name": "dblprime",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementCopyrightCharacter": {
            "type": "element",
            "name": "copyright",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementCopyleft": {
            "type": "element",
            "name": "copyleft",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTaskWW": {
            "type": "element",
            "name": "task",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementHintWW"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementSolutionWW"
                },
                {
                    "ref": "ElementStatementExerciseWW"
                },
                {
                    "ref": "ElementTaskWW"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTitle": {
            "type": "element",
            "name": "title",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementXref": {
            "type": "element",
            "name": "xref",
            "attributes": {
                "ref": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "first": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "last": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "provisional": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "text": {
                    "optional": true,
                    "type": [
                        "\"local\"",
                        "\"global\"",
                        "\"hybrid\"",
                        "\"type-local\"",
                        "\"type-global\"",
                        "\"type-hybrid\"",
                        "\"phrase-global\"",
                        "\"phrase-hybrid\"",
                        "\"type-local-title\"",
                        "\"type-global-title\"",
                        "\"title\"",
                        "\"custom\""
                    ]
                },
                "detail": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementXetex": {
            "type": "element",
            "name": "xetex",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementXelatex": {
            "type": "element",
            "name": "xelatex",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementWebwork": {
            "type": "element",
            "name": "webwork",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementVs": {
            "type": "element",
            "name": "vs",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementViz": {
            "type": "element",
            "name": "viz",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementToday": {
            "type": "element",
            "name": "today",
            "attributes": {
                "format": {
                    "optional": true,
                    "type": [
                        "\"month-day-year\"",
                        "\"month-day\"",
                        "\"weekday-month-day-year\"",
                        "\"weekday-month-day\"",
                        "\"weekday\"",
                        "\"yyyy-mm-dd\"",
                        "\"yyyy/mm/dd\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTimesignature": {
            "type": "element",
            "name": "timesignature",
            "attributes": {
                "top": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "bottom": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTimeofday": {
            "type": "element",
            "name": "timeofday",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTex": {
            "type": "element",
            "name": "tex",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementTerm": {
            "type": "element",
            "name": "term",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementWWVariable": {
            "type": "element",
            "name": "var",
            "attributes": {
                "name": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "evaluator": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "data": {
                    "optional": true,
                    "type": [
                        "\"pgml\""
                    ]
                },
                "category": {
                    "optional": true,
                    "type": [
                        "\"angle\"",
                        "\"decimal\"",
                        "\"exponent\"",
                        "\"formula\"",
                        "\"fraction\"",
                        "\"inequality\"",
                        "\"integer\"",
                        "\"interval\"",
                        "\"logarithm\"",
                        "\"limit\"",
                        "\"number\"",
                        "\"point\"",
                        "\"syntax\"",
                        "\"quantity\"",
                        "\"vector\""
                    ]
                },
                "form": {
                    "optional": true,
                    "type": [
                        "\"essay\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementUrl": {
            "type": "element",
            "name": "url",
            "attributes": {
                "href": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "visual": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTaxon": {
            "type": "element",
            "name": "taxon",
            "attributes": {
                "ncbi": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementGenus"
                },
                {
                    "ref": "ElementSpecies"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementSpecies": {
            "type": "element",
            "name": "species",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementGenus": {
            "type": "element",
            "name": "genus",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementTage": {
            "type": "element",
            "name": "tage",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementTag": {
            "type": "element",
            "name": "tag",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementStale": {
            "type": "element",
            "name": "stale",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementSq": {
            "type": "element",
            "name": "sq",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementScaledeg": {
            "type": "element",
            "name": "scaledeg",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementQuantity": {
            "type": "element",
            "name": "quantity",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementMag"
                },
                {
                    "ref": "ElementPer"
                },
                {
                    "ref": "ElementUnit"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementUnit": {
            "type": "element",
            "name": "unit",
            "attributes": {
                "prefix": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "base": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "exp": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPer": {
            "type": "element",
            "name": "per",
            "attributes": {
                "prefix": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "base": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "exp": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMag": {
            "type": "element",
            "name": "mag",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementQ": {
            "type": "element",
            "name": "q",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementPubtitle": {
            "type": "element",
            "name": "pubtitle",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementPs": {
            "type": "element",
            "name": "ps",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPretext": {
            "type": "element",
            "name": "pretext",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPrefigure": {
            "type": "element",
            "name": "prefigure",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPm": {
            "type": "element",
            "name": "pm",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPf": {
            "type": "element",
            "name": "pf",
            "attributes": {
                "language": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementNb": {
            "type": "element",
            "name": "nb",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementNatural": {
            "type": "element",
            "name": "natural",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementN": {
            "type": "element",
            "name": "n",
            "attributes": {
                "pc": {
                    "optional": false,
                    "type": [
                        "\"A\"",
                        "\"B\"",
                        "\"C\"",
                        "\"D\"",
                        "\"E\"",
                        "\"F\"",
                        "\"G\"",
                        "\"a\"",
                        "\"b\"",
                        "\"c\"",
                        "\"d\"",
                        "\"e\"",
                        "\"f\"",
                        "\"g\"",
                        "\"1\"",
                        "\"2\"",
                        "\"3\"",
                        "\"4\"",
                        "\"5\"",
                        "\"6\"",
                        "\"7\"",
                        "\"8\"",
                        "\"9\"",
                        "\"10\""
                    ]
                },
                "acc": {
                    "optional": true,
                    "type": [
                        "\"doublesharp\"",
                        "\"sharp\"",
                        "\"flat\"",
                        "\"doubleflat\""
                    ]
                },
                "octave": {
                    "optional": true,
                    "type": [
                        "\"1\"",
                        "\"2\"",
                        "\"3\"",
                        "\"4\"",
                        "\"5\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMusicSharp": {
            "type": "element",
            "name": "sharp",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMusicFlat": {
            "type": "element",
            "name": "flat",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMathInline": {
            "type": "element",
            "name": "m",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementFillInMath"
                },
                {
                    "ref": "ElementWWVariable"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementFillInMath": {
            "type": "element",
            "name": "fillin",
            "attributes": {
                "fill": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "characters": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLatex": {
            "type": "element",
            "name": "latex",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementInsert": {
            "type": "element",
            "name": "insert",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementInit": {
            "type": "element",
            "name": "init",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementIe": {
            "type": "element",
            "name": "ie",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementForeign": {
            "type": "element",
            "name": "foreign",
            "attributes": {
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementFillInText": {
            "type": "element",
            "name": "fillin",
            "attributes": {
                "characters": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "rows": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "cols": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementEtc": {
            "type": "element",
            "name": "etc",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementEtal": {
            "type": "element",
            "name": "etal",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementEmail": {
            "type": "element",
            "name": "email",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementEm": {
            "type": "element",
            "name": "em",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementEg": {
            "type": "element",
            "name": "eg",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDoublesharp": {
            "type": "element",
            "name": "doublesharp",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDoubleflat": {
            "type": "element",
            "name": "doubleflat",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDelete": {
            "type": "element",
            "name": "delete",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementDblbrackets": {
            "type": "element",
            "name": "dblbrackets",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementDataUrl": {
            "type": "element",
            "name": "dataurl",
            "attributes": {
                "href": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "source": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "visual": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementChord": {
            "type": "element",
            "name": "chord",
            "attributes": {
                "root": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "mode": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "bps": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "bass": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "suspended": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "parentheses": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAlteration"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAlteration": {
            "type": "element",
            "name": "alteration",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCa": {
            "type": "element",
            "name": "ca",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementC": {
            "type": "element",
            "name": "c",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBc": {
            "type": "element",
            "name": "bc",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementAttr": {
            "type": "element",
            "name": "attr",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementArticletitle": {
            "type": "element",
            "name": "articletitle",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCustom": {
            "type": "element",
            "name": "custom",
            "attributes": {
                "ref": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementAngles": {
            "type": "element",
            "name": "angles",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAm": {
            "type": "element",
            "name": "am",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementAlert": {
            "type": "element",
            "name": "alert",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAd": {
            "type": "element",
            "name": "ad",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementAcro": {
            "type": "element",
            "name": "acro",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAbbr": {
            "type": "element",
            "name": "abbr",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementStatementExerciseWW": {
            "type": "element",
            "name": "statement",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementImageWW"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementWWInstruction"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementWWInstruction": {
            "type": "element",
            "name": "instruction",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTabular": {
            "type": "element",
            "name": "tabular",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "row-headers": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "break": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\"",
                        "\"justify\""
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "top": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "bottom": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "left": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "right": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementTableColumn"
                },
                {
                    "ref": "ElementTableRow"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTableRow": {
            "type": "element",
            "name": "row",
            "attributes": {
                "header": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\"",
                        "\"vertical\""
                    ]
                },
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\"",
                        "\"justify\""
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "bottom": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "left": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementTableCell"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTableCell": {
            "type": "element",
            "name": "cell",
            "attributes": {
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\"",
                        "\"justify\""
                    ]
                },
                "bottom": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "right": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "colspan": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLongLine"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTableNote"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTableNote": {
            "type": "element",
            "name": "tn",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementParagraph": {
            "type": "element",
            "name": "p",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCodeDisplay"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementFootnote"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathDisplay"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementNotation"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUl"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementUl": {
            "type": "element",
            "name": "ul",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "cols": {
                    "optional": true,
                    "type": [
                        "\"2\"",
                        "\"3\"",
                        "\"4\"",
                        "\"5\"",
                        "\"6\""
                    ]
                },
                "marker": {
                    "optional": true,
                    "type": [
                        "\"disc\"",
                        "\"circle\"",
                        "\"square\"",
                        "\"\""
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementListItem"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementListItem": {
            "type": "element",
            "name": "li",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCodeDisplay"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementFootnote"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathDisplay"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementNotation"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUl"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementVideo": {
            "type": "element",
            "name": "video",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "aspect": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "start": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "end": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "play-at": {
                    "optional": true,
                    "type": [
                        "\"embed\"",
                        "\"popout\"",
                        "\"select\""
                    ]
                },
                "preview": {
                    "optional": true,
                    "type": [
                        "\"default\"",
                        "\"generic\"",
                        "string"
                    ]
                },
                "source": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "href": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "youtube": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "youtubeplaylist": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "vimeo": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementTrack"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTrack": {
            "type": "element",
            "name": "track",
            "attributes": {
                "kind": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "listing": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "source": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "default": {
                    "optional": true,
                    "type": [
                        "\"yes\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSideBySideGroup": {
            "type": "element",
            "name": "sbsgroup",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "widths": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "valigns": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementSideBySide"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSideBySide": {
            "type": "element",
            "name": "sidebyside",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "widths": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "valigns": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementFigureInterior"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementStack"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementStack": {
            "type": "element",
            "name": "stack",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementProgram": {
            "type": "element",
            "name": "program",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "autorun": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "chatcodes": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "codelens": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "codetailor": {
                    "optional": true,
                    "type": [
                        "\"all\"",
                        "\"incorrect\""
                    ]
                },
                "codetailor-fallback": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "starting-step": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "compiler-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "extra-compiler-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "database": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "datafile": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "add-files": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "compile-also": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "download": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "hidecode": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "highlight-lines": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "include": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "filename": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "interactive": {
                    "optional": true,
                    "type": [
                        "\"codelens\"",
                        "\"activecode\"",
                        "\"no\""
                    ]
                },
                "interpreter-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "language": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "line-numbers": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "linker-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "timelimit": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pck": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "scene": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCodelensCheckpoint"
                },
                {
                    "ref": "ElementProgramCode"
                },
                {
                    "ref": "ElementProgramPostamble"
                },
                {
                    "ref": "ElementProgramPreamble"
                },
                {
                    "ref": "ElementProgramStdin"
                },
                {
                    "ref": "ElementProgramTests"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementProgramTests": {
            "type": "element",
            "name": "tests",
            "attributes": {
                "visible": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIotest"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementIotest": {
            "type": "element",
            "name": "iotest",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementInput"
                },
                {
                    "ref": "ElementOutput"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOutput": {
            "type": "element",
            "name": "output",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementInput": {
            "type": "element",
            "name": "input",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementProgramStdin": {
            "type": "element",
            "name": "stdin",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementProgramPreamble": {
            "type": "element",
            "name": "preamble",
            "attributes": {
                "visible": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementProgramPostamble": {
            "type": "element",
            "name": "postamble",
            "attributes": {
                "visible": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementProgramCode": {
            "type": "element",
            "name": "code",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementCodelensCheckpoint": {
            "type": "element",
            "name": "checkpoint",
            "attributes": {
                "line": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "answer": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "answer-variable": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementFeedback"
                },
                {
                    "ref": "ElementPrompt"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPrompt": {
            "type": "element",
            "name": "prompt",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementFeedback": {
            "type": "element",
            "name": "feedback",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementPreformatted": {
            "type": "element",
            "name": "pre",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCodeLine"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCodeLine": {
            "type": "element",
            "name": "cline",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementOl": {
            "type": "element",
            "name": "ol",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "cols": {
                    "optional": true,
                    "type": [
                        "\"2\"",
                        "\"3\"",
                        "\"4\"",
                        "\"5\"",
                        "\"6\""
                    ]
                },
                "marker": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementListItem"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementImageRaster": {
            "type": "element",
            "name": "image",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "rotate": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "archive": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "source": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "decorative": {
                    "optional": true,
                    "type": [
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementImageDescription"
                },
                {
                    "ref": "ElementImageShortDescription"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementImageShortDescription": {
            "type": "element",
            "name": "shortdescription",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementWWVariable"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementImageDescription": {
            "type": "element",
            "name": "description",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementTabular"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementImagePG": {
            "type": "element",
            "name": "image",
            "attributes": {
                "pg-name": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementImageCode": {
            "type": "element",
            "name": "image",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "archive": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "decorative": {
                    "optional": true,
                    "type": [
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAsymptote"
                },
                {
                    "ref": "ElementCodeLatexImage"
                },
                {
                    "ref": "ElementImageDescription"
                },
                {
                    "ref": "ElementImageShortDescriptionCode"
                },
                {
                    "ref": "ElementMermaid"
                },
                {
                    "ref": "ElementPfprefigure"
                },
                {
                    "ref": "ElementSageplot"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSageplot": {
            "type": "element",
            "name": "sageplot",
            "attributes": {
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "variant": {
                    "optional": true,
                    "type": [
                        "\"2d\"",
                        "\"3d\""
                    ]
                },
                "aspect": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementPfprefigure": {
            "type": "element",
            "name": "pf:prefigure",
            "attributes": {
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMermaid": {
            "type": "element",
            "name": "mermaid",
            "attributes": {
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementImageShortDescriptionCode": {
            "type": "element",
            "name": "shortdescription",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementWWVariable"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCodeLatexImage": {
            "type": "element",
            "name": "latex-image",
            "attributes": {
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementAsymptote": {
            "type": "element",
            "name": "asymptote",
            "attributes": {
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementDl": {
            "type": "element",
            "name": "dl",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "\"narrow\"",
                        "\"medium\"",
                        "\"wide\""
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementDefinitionListItem"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDefinitionListItem": {
            "type": "element",
            "name": "li",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSage": {
            "type": "element",
            "name": "sage",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "doctest": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "tolerance": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "auto-evaluate": {
                    "optional": true,
                    "type": [
                        "\"no\"",
                        "\"yes\""
                    ]
                },
                "language": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "type": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementSageInput"
                },
                {
                    "ref": "ElementSageOutput"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSageOutput": {
            "type": "element",
            "name": "output",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementSageInput": {
            "type": "element",
            "name": "input",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementIndex": {
            "type": "element",
            "name": "idx",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "sortby": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "start": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "finish": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIdxHeading"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementSee"
                },
                {
                    "ref": "ElementSeealso"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementSeealso": {
            "type": "element",
            "name": "seealso",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementSee": {
            "type": "element",
            "name": "see",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementIdxHeading": {
            "type": "element",
            "name": "h",
            "attributes": {
                "sortby": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementHistorical": {
            "type": "element",
            "name": "historical",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConsole": {
            "type": "element",
            "name": "console",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "prompt": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "continuation": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConsoleInput"
                },
                {
                    "ref": "ElementConsoleOutput"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConsoleOutput": {
            "type": "element",
            "name": "output",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementConsoleInput": {
            "type": "element",
            "name": "input",
            "attributes": {
                "prompt": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "continuation": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBlockQuote": {
            "type": "element",
            "name": "blockquote",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAttribution"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAttribution": {
            "type": "element",
            "name": "attribution",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLongLine"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementLongLine": {
            "type": "element",
            "name": "line",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAudio": {
            "type": "element",
            "name": "audio",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "start": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "end": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "source": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "href": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementFigureTable": {
            "type": "element",
            "name": "table",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementShortTitle": {
            "type": "element",
            "name": "shorttitle",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementPlainTitle": {
            "type": "element",
            "name": "plaintitle",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementFigureListing": {
            "type": "element",
            "name": "listing",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementFigureList": {
            "type": "element",
            "name": "list",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIntroductionText": {
            "type": "element",
            "name": "introduction",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConclusionText": {
            "type": "element",
            "name": "conclusion",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementFigure": {
            "type": "element",
            "name": "figure",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementCaption"
                },
                {
                    "ref": "ElementFigureStack"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementMuseScore"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementMuseScore": {
            "type": "element",
            "name": "score",
            "attributes": {
                "musescoreuser": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "musescore": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementFigureStack": {
            "type": "element",
            "name": "stack",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementFigureInterior"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementFigureInterior": {
            "type": "element",
            "name": "figure",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCaption"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementMuseScore"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCaption": {
            "type": "element",
            "name": "caption",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBiographical": {
            "type": "element",
            "name": "biographical",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAside": {
            "type": "element",
            "name": "aside",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPoem": {
            "type": "element",
            "name": "poem",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPoemAuthor"
                },
                {
                    "ref": "ElementPoemLine"
                },
                {
                    "ref": "ElementStanza"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementStanza": {
            "type": "element",
            "name": "stanza",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPoemLine"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPoemLine": {
            "type": "element",
            "name": "line",
            "attributes": {
                "indent": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementPoemAuthor": {
            "type": "element",
            "name": "author",
            "attributes": {
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementExercise": {
            "type": "element",
            "name": "exercise",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "number": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatementExercise"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWebWorkAuthored"
                },
                {
                    "ref": "ElementWebWorkSource"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTask": {
            "type": "element",
            "name": "task",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementStatement": {
            "type": "element",
            "name": "statement",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSolution": {
            "type": "element",
            "name": "solution",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementProof": {
            "type": "element",
            "name": "proof",
            "attributes": {
                "ref": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "text": {
                    "optional": true,
                    "type": [
                        "\"local\"",
                        "\"global\"",
                        "\"hybrid\"",
                        "\"type-local\"",
                        "\"type-global\"",
                        "\"type-hybrid\"",
                        "\"phrase-global\"",
                        "\"phrase-hybrid\"",
                        "\"type-local-title\"",
                        "\"type-global-title\"",
                        "\"title\"",
                        "\"custom\""
                    ]
                },
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementCase"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCase": {
            "type": "element",
            "name": "case",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "direction": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIntroductionStatement": {
            "type": "element",
            "name": "introduction",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHint": {
            "type": "element",
            "name": "hint",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConclusionStatement": {
            "type": "element",
            "name": "conclusion",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAnswer": {
            "type": "element",
            "name": "answer",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementStatementExercise": {
            "type": "element",
            "name": "statement",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementNotation": {
            "type": "element",
            "name": "notation",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementNotationDescription"
                },
                {
                    "ref": "ElementUsage"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementUsage": {
            "type": "element",
            "name": "usage",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementMathInline"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementNotationDescription": {
            "type": "element",
            "name": "description",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementMathDisplay": {
            "type": "element",
            "name": "md",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "number": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "tag": {
                    "optional": true,
                    "type": [
                        "\"star\"",
                        "\"dstar\"",
                        "\"tstar\"",
                        "\"dagger\"",
                        "\"ddagger\"",
                        "\"tdagger\"",
                        "\"daggerdbl\"",
                        "\"ddaggerdbl\"",
                        "\"tdaggerdbl\"",
                        "\"hash\"",
                        "\"dhash\"",
                        "\"thash\"",
                        "\"maltese\"",
                        "\"dmaltese\"",
                        "\"tmaltese\""
                    ]
                },
                "break": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "alignment": {
                    "optional": true,
                    "type": [
                        "\"align\"",
                        "\"gather\"",
                        "\"alignat\""
                    ]
                },
                "alignat-columns": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementFillInMath"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementMathIntertext"
                },
                {
                    "ref": "ElementMathRow"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementMathRow": {
            "type": "element",
            "name": "mrow",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "number": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "tag": {
                    "optional": true,
                    "type": [
                        "\"star\"",
                        "\"dstar\"",
                        "\"tstar\"",
                        "\"dagger\"",
                        "\"ddagger\"",
                        "\"tdagger\"",
                        "\"daggerdbl\"",
                        "\"ddaggerdbl\"",
                        "\"tdaggerdbl\"",
                        "\"hash\"",
                        "\"dhash\"",
                        "\"thash\"",
                        "\"maltese\"",
                        "\"dmaltese\"",
                        "\"tmaltese\""
                    ]
                },
                "break": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementFillInMath"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementMathIntertext": {
            "type": "element",
            "name": "intertext",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementFootnote": {
            "type": "element",
            "name": "fn",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCodeDisplay": {
            "type": "element",
            "name": "cd",
            "attributes": {
                "latexsep": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "showspaces": {
                    "optional": true,
                    "type": [
                        "\"all\"",
                        "\"none\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCodeLine"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTableColumn": {
            "type": "element",
            "name": "col",
            "attributes": {
                "halign": {
                    "optional": true,
                    "type": [
                        "\"left\"",
                        "\"center\"",
                        "\"right\"",
                        "\"justify\""
                    ]
                },
                "top": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "right": {
                    "optional": true,
                    "type": [
                        "\"none\"",
                        "\"minor\"",
                        "\"medium\"",
                        "\"major\""
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementImageWW": {
            "type": "element",
            "name": "image",
            "attributes": {
                "pg-name": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "decorative": {
                    "optional": true,
                    "type": [
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementImageDescription"
                },
                {
                    "ref": "ElementImageShortDescriptionCode"
                },
                {
                    "ref": "ElementWWLatexImage"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementWWLatexImage": {
            "type": "element",
            "name": "latex-image",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementSolutionWW": {
            "type": "element",
            "name": "solution",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementImageWW"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementTabular"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHintWW": {
            "type": "element",
            "name": "hint",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementImageWW"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementTabular"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPgCode": {
            "type": "element",
            "name": "pg-code",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementGlossary": {
            "type": "element",
            "name": "glossary",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementGlossaryItem"
                },
                {
                    "ref": "ElementHeadNote"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHeadNote": {
            "type": "element",
            "name": "headnote",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSideBySideNoNumber": {
            "type": "element",
            "name": "sidebyside",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "widths": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "valigns": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementStack"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSideBySideGroupNoNumber": {
            "type": "element",
            "name": "sbsgroup",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pause": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "landscape": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "widths": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "valigns": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementSideBySideNoNumber"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementGlossaryItem": {
            "type": "element",
            "name": "gi",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementReferences": {
            "type": "element",
            "name": "references",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementBibliographyItem"
                },
                {
                    "ref": "ElementHeadNote"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBibliographyItem": {
            "type": "element",
            "name": "biblio",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "type": {
                    "optional": true,
                    "type": [
                        "\"article\"",
                        "\"article-journal\"",
                        "\"article-magazine\"",
                        "\"article-newspaper\"",
                        "\"book\"",
                        "\"chapter\"",
                        "\"collection\"",
                        "\"dataset\"",
                        "\"document\"",
                        "\"entry\"",
                        "\"entry-dictionary\"",
                        "\"entry-encyclopedia\"",
                        "\"manuscript\"",
                        "\"paper-conference\"",
                        "\"patent\"",
                        "\"report\"",
                        "\"review\"",
                        "\"software\"",
                        "\"speech\"",
                        "\"thesis\"",
                        "\"webpage\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementBibAccessed"
                },
                {
                    "ref": "ElementBibArchive"
                },
                {
                    "ref": "ElementBibArchiveLocation"
                },
                {
                    "ref": "ElementBibAuthor"
                },
                {
                    "ref": "ElementBibChapterNumber"
                },
                {
                    "ref": "ElementBibCollectionNumber"
                },
                {
                    "ref": "ElementBibCollectionTitle"
                },
                {
                    "ref": "ElementBibContainerTitle"
                },
                {
                    "ref": "ElementBibContainerTitleShort"
                },
                {
                    "ref": "ElementBibDOI"
                },
                {
                    "ref": "ElementBibEditor"
                },
                {
                    "ref": "ElementBibEvent"
                },
                {
                    "ref": "ElementBibGenre"
                },
                {
                    "ref": "ElementBibISBN"
                },
                {
                    "ref": "ElementBibISSN"
                },
                {
                    "ref": "ElementBibIssue"
                },
                {
                    "ref": "ElementBibIssued"
                },
                {
                    "ref": "ElementBibJournal"
                },
                {
                    "ref": "ElementBibNote"
                },
                {
                    "ref": "ElementBibNumber"
                },
                {
                    "ref": "ElementBibNumberOfPages"
                },
                {
                    "ref": "ElementBibNumberOfVolumes"
                },
                {
                    "ref": "ElementBibPage"
                },
                {
                    "ref": "ElementBibPageFirst"
                },
                {
                    "ref": "ElementBibPages"
                },
                {
                    "ref": "ElementBibPublisher"
                },
                {
                    "ref": "ElementBibPublisherPlace"
                },
                {
                    "ref": "ElementBibPubnote"
                },
                {
                    "ref": "ElementBibSeries"
                },
                {
                    "ref": "ElementBibStatus"
                },
                {
                    "ref": "ElementBibTitle"
                },
                {
                    "ref": "ElementBibURL"
                },
                {
                    "ref": "ElementBibVersion"
                },
                {
                    "ref": "ElementBibVolume"
                },
                {
                    "ref": "ElementBibYear"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCSLAuthor"
                },
                {
                    "ref": "ElementCSLEditor"
                },
                {
                    "ref": "ElementCSLTranslator"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEdition"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIbid"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementIbid": {
            "type": "element",
            "name": "ibid",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementEdition": {
            "type": "element",
            "name": "edition",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementCSLTranslator": {
            "type": "element",
            "name": "translator",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCSLName"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCSLName": {
            "type": "element",
            "name": "name",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementBibDroppingParticle"
                },
                {
                    "ref": "ElementBibFamily"
                },
                {
                    "ref": "ElementBibGiven"
                },
                {
                    "ref": "ElementBibLiteral"
                },
                {
                    "ref": "ElementBibNonDroppingParticle"
                },
                {
                    "ref": "ElementBibStaticOrdering"
                },
                {
                    "ref": "ElementBibSuffix"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBibSuffix": {
            "type": "element",
            "name": "suffix",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibStaticOrdering": {
            "type": "element",
            "name": "static-ordering",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibNonDroppingParticle": {
            "type": "element",
            "name": "non-dropping-particle",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibLiteral": {
            "type": "element",
            "name": "literal",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibGiven": {
            "type": "element",
            "name": "given",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibFamily": {
            "type": "element",
            "name": "family",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibDroppingParticle": {
            "type": "element",
            "name": "dropping-particle",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementCSLEditor": {
            "type": "element",
            "name": "editor",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCSLName"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCSLAuthor": {
            "type": "element",
            "name": "author",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCSLName"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBibYear": {
            "type": "element",
            "name": "year",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibVolume": {
            "type": "element",
            "name": "volume",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibVersion": {
            "type": "element",
            "name": "version",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibURL": {
            "type": "element",
            "name": "URL",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibTitle": {
            "type": "element",
            "name": "title",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibStatus": {
            "type": "element",
            "name": "status",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibSeries": {
            "type": "element",
            "name": "series",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibPubnote": {
            "type": "element",
            "name": "pubnote",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibPublisherPlace": {
            "type": "element",
            "name": "publisher-place",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibPublisher": {
            "type": "element",
            "name": "publisher",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibPages": {
            "type": "element",
            "name": "pages",
            "attributes": {
                "start": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "end": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibPageFirst": {
            "type": "element",
            "name": "page-first",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibPage": {
            "type": "element",
            "name": "page",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibNumberOfVolumes": {
            "type": "element",
            "name": "number-of-volumes",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibNumberOfPages": {
            "type": "element",
            "name": "number-of-pages",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibNumber": {
            "type": "element",
            "name": "number",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibNote": {
            "type": "element",
            "name": "note",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementParagraph"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBibJournal": {
            "type": "element",
            "name": "journal",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibIssued": {
            "type": "element",
            "name": "issued",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementBibDate"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBibDate": {
            "type": "element",
            "name": "date",
            "attributes": {
                "year": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "month": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "day": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementBibIssue": {
            "type": "element",
            "name": "issue",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibISSN": {
            "type": "element",
            "name": "ISSN",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibISBN": {
            "type": "element",
            "name": "ISBN",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibGenre": {
            "type": "element",
            "name": "genre",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibEvent": {
            "type": "element",
            "name": "event",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibEditor": {
            "type": "element",
            "name": "editor",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibDOI": {
            "type": "element",
            "name": "DOI",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibContainerTitleShort": {
            "type": "element",
            "name": "container-title-short",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibContainerTitle": {
            "type": "element",
            "name": "container-title",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibCollectionTitle": {
            "type": "element",
            "name": "collection-title",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibCollectionNumber": {
            "type": "element",
            "name": "collection-number",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibChapterNumber": {
            "type": "element",
            "name": "chapter-number",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibAuthor": {
            "type": "element",
            "name": "author",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibArchiveLocation": {
            "type": "element",
            "name": "archive_location",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementBibArchive": {
            "type": "element",
            "name": "archive",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementBibAccessed": {
            "type": "element",
            "name": "accessed",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementBibDate"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIndexDivision": {
            "type": "element",
            "name": "index",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementHeadNote"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIndexList"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIndexList": {
            "type": "element",
            "name": "index-list",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementBookAppendix": {
            "type": "element",
            "name": "appendix",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeadNote"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNotationList"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSection"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementWorksheet": {
            "type": "element",
            "name": "worksheet",
            "attributes": {
                "margin": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "top": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "bottom": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "right": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "left": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "courseid": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "series": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "seriescode": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementPage"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementWarning": {
            "type": "element",
            "name": "warning",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTheorem": {
            "type": "element",
            "name": "theorem",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOrigins": {
            "type": "element",
            "name": "origins",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCreator": {
            "type": "element",
            "name": "creator",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementTechnology": {
            "type": "element",
            "name": "technology",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementRemark": {
            "type": "element",
            "name": "remark",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementQuestion": {
            "type": "element",
            "name": "question",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementProposition": {
            "type": "element",
            "name": "proposition",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementProject": {
            "type": "element",
            "name": "project",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWebWorkAuthored"
                },
                {
                    "ref": "ElementWebWorkSource"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPrelude": {
            "type": "element",
            "name": "prelude",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPostlude": {
            "type": "element",
            "name": "postlude",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementProblem": {
            "type": "element",
            "name": "problem",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPrinciple": {
            "type": "element",
            "name": "principle",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementParagraphs": {
            "type": "element",
            "name": "paragraphs",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOpenquestion": {
            "type": "element",
            "name": "openquestion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementContext"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementDiscussion"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementOpenProblemTask"
                },
                {
                    "ref": "ElementOpinion"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementStatus"
                },
                {
                    "ref": "ElementSuggestion"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSuggestion": {
            "type": "element",
            "name": "suggestion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementStatus": {
            "type": "element",
            "name": "status",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOpinion": {
            "type": "element",
            "name": "opinion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOpenProblemTask": {
            "type": "element",
            "name": "task",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementContext"
                },
                {
                    "ref": "ElementDiscussion"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementOpenProblemTask"
                },
                {
                    "ref": "ElementOpinion"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementStatus"
                },
                {
                    "ref": "ElementSuggestion"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDiscussion": {
            "type": "element",
            "name": "discussion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementContext": {
            "type": "element",
            "name": "context",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOpenproblem": {
            "type": "element",
            "name": "openproblem",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementContext"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementDiscussion"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementOpenProblemTask"
                },
                {
                    "ref": "ElementOpinion"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementStatus"
                },
                {
                    "ref": "ElementSuggestion"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOpenconjecture": {
            "type": "element",
            "name": "openconjecture",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementContext"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementDiscussion"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementOpenProblemTask"
                },
                {
                    "ref": "ElementOpinion"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementStatus"
                },
                {
                    "ref": "ElementSuggestion"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementObservation": {
            "type": "element",
            "name": "observation",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementNote": {
            "type": "element",
            "name": "note",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementListGenerator": {
            "type": "element",
            "name": "list-of",
            "attributes": {
                "elements": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "scope": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "divisions": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "empty": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLemma": {
            "type": "element",
            "name": "lemma",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementInvestigation": {
            "type": "element",
            "name": "investigation",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWebWorkAuthored"
                },
                {
                    "ref": "ElementWebWorkSource"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementInsight": {
            "type": "element",
            "name": "insight",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIdentity": {
            "type": "element",
            "name": "identity",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHypothesis": {
            "type": "element",
            "name": "hypothesis",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHeuristic": {
            "type": "element",
            "name": "heuristic",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementFragment": {
            "type": "element",
            "name": "fragment",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "filename": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCode"
                },
                {
                    "ref": "ElementFragref"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementFragref": {
            "type": "element",
            "name": "fragref",
            "attributes": {
                "ref": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementCode": {
            "type": "element",
            "name": "code",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementFact": {
            "type": "element",
            "name": "fact",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementExploration": {
            "type": "element",
            "name": "exploration",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWebWorkAuthored"
                },
                {
                    "ref": "ElementWebWorkSource"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementExample": {
            "type": "element",
            "name": "example",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDefinition": {
            "type": "element",
            "name": "definition",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementNotation"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementData": {
            "type": "element",
            "name": "data",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCorollary": {
            "type": "element",
            "name": "corollary",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConvention": {
            "type": "element",
            "name": "convention",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConjecture": {
            "type": "element",
            "name": "conjecture",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementComputation": {
            "type": "element",
            "name": "computation",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementClaim": {
            "type": "element",
            "name": "claim",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAxiom": {
            "type": "element",
            "name": "axiom",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAssumption": {
            "type": "element",
            "name": "assumption",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAssemblage": {
            "type": "element",
            "name": "assemblage",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAlgorithm": {
            "type": "element",
            "name": "algorithm",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementCreator"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementOrigins"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementActivity": {
            "type": "element",
            "name": "activity",
            "attributes": {
                "workspace": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAnswer"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConclusionStatement"
                },
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementHint"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatement"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPostlude"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrelude"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolution"
                },
                {
                    "ref": "ElementStatement"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTask"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWebWorkAuthored"
                },
                {
                    "ref": "ElementWebWorkSource"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPage": {
            "type": "element",
            "name": "page",
            "attributes": {
                "pages": {
                    "optional": true,
                    "type": [
                        "string",
                        "\"multiple\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementOutcomes": {
            "type": "element",
            "name": "outcomes",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementObjectives": {
            "type": "element",
            "name": "objectives",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionText"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionText"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementUl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIntroductionDivision": {
            "type": "element",
            "name": "introduction",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConclusionDivision": {
            "type": "element",
            "name": "conclusion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSolutions": {
            "type": "element",
            "name": "solutions",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "inline": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "divisional": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "project": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "admit": {
                    "optional": true,
                    "type": [
                        "\"all\"",
                        "\"odd\"",
                        "\"even\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSection": {
            "type": "element",
            "name": "section",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementSubsection"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSubsection": {
            "type": "element",
            "name": "subsection",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementSubsubsection"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSubsubsection": {
            "type": "element",
            "name": "subsubsection",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementReadingQuestions": {
            "type": "element",
            "name": "reading-questions",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementHandout": {
            "type": "element",
            "name": "handout",
            "attributes": {
                "margin": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "top": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "bottom": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "right": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "left": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementPage"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementExercises": {
            "type": "element",
            "name": "exercises",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExerciseGroup"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSubexercises"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSubexercises": {
            "type": "element",
            "name": "subexercises",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionDivision"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExerciseGroup"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionDivision"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementExerciseGroup": {
            "type": "element",
            "name": "exercisegroup",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "cols": {
                    "optional": true,
                    "type": [
                        "\"2\"",
                        "\"3\"",
                        "\"4\"",
                        "\"5\"",
                        "\"6\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementConclusionStatementNoNumber"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIntroductionStatementNoNumber"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementIntroductionStatementNoNumber": {
            "type": "element",
            "name": "introduction",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConclusionStatementNoNumber": {
            "type": "element",
            "name": "conclusion",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAuthorByline": {
            "type": "element",
            "name": "author",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementIntroductionCompanion": {
            "type": "element",
            "name": "introduction",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementConclusionCompanion": {
            "type": "element",
            "name": "conclusion",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementLinedTitle": {
            "type": "element",
            "name": "title",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementLongLine"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementNotationList": {
            "type": "element",
            "name": "notation-list",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementArticleAppendix": {
            "type": "element",
            "name": "appendix",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeadNote"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNotationList"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementSubsection"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAcknowledgement": {
            "type": "element",
            "name": "acknowledgement",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphsNoNumber"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementParagraphsNoNumber": {
            "type": "element",
            "name": "paragraphs",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPreface": {
            "type": "element",
            "name": "preface",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAttribution"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementContributors"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphsNoNumber"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementContributors": {
            "type": "element",
            "name": "contributors",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementContributor"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementContributor": {
            "type": "element",
            "name": "contributor",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAffiliation"
                },
                {
                    "ref": "ElementDepartment"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInstitution"
                },
                {
                    "ref": "ElementLocation"
                },
                {
                    "ref": "ElementPersonName"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPersonName": {
            "type": "element",
            "name": "personname",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementLocation": {
            "type": "element",
            "name": "location",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementShortLine"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementShortLine": {
            "type": "element",
            "name": "line",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementInstitution": {
            "type": "element",
            "name": "institution",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementShortLine"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementDepartment": {
            "type": "element",
            "name": "department",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementShortLine"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAffiliation": {
            "type": "element",
            "name": "affiliation",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementDepartment"
                },
                {
                    "ref": "ElementInstitution"
                },
                {
                    "ref": "ElementLocation"
                },
                {
                    "ref": "ElementPosition"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPosition": {
            "type": "element",
            "name": "position",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementShortLine"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementArticleBackMatter": {
            "type": "element",
            "name": "backmatter",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementArticleAppendix"
                },
                {
                    "ref": "ElementColophonBack"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIndexDivision"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementColophonBack": {
            "type": "element",
            "name": "colophon",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBookBackMatter": {
            "type": "element",
            "name": "backmatter",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementBookAppendix"
                },
                {
                    "ref": "ElementColophonBack"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementIndexDivision"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementArticleFrontMatter": {
            "type": "element",
            "name": "frontmatter",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbstract"
                },
                {
                    "ref": "ElementBibinfo"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementTitlePage"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTitlePage": {
            "type": "element",
            "name": "titlepage",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementTitlepageItems"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementTitlepageItems": {
            "type": "element",
            "name": "titlepage-items",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementBibinfo": {
            "type": "element",
            "name": "bibinfo",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAuthor"
                },
                {
                    "ref": "ElementColophonCredit"
                },
                {
                    "ref": "ElementCopyright"
                },
                {
                    "ref": "ElementCredit"
                },
                {
                    "ref": "ElementDate"
                },
                {
                    "ref": "ElementEdition"
                },
                {
                    "ref": "ElementEditor"
                },
                {
                    "ref": "ElementEvent"
                },
                {
                    "ref": "ElementKeywords"
                },
                {
                    "ref": "ElementSupport"
                },
                {
                    "ref": "ElementWebsite"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementWebsite": {
            "type": "element",
            "name": "website",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementUrl"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSupport": {
            "type": "element",
            "name": "support",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCodeDisplay"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementFootnote"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathDisplay"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementNotation"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUl"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementKeywords": {
            "type": "element",
            "name": "keywords",
            "attributes": {
                "authority": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "variant": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementKeyword"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementKeyword": {
            "type": "element",
            "name": "keyword",
            "attributes": {
                "primary": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTrademark"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementEvent": {
            "type": "element",
            "name": "event",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementEditor": {
            "type": "element",
            "name": "editor",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAffiliation"
                },
                {
                    "ref": "ElementDepartment"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementInstitution"
                },
                {
                    "ref": "ElementLocation"
                },
                {
                    "ref": "ElementPersonName"
                },
                {
                    "ref": "ElementPosition"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDate": {
            "type": "element",
            "name": "date",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementCredit": {
            "type": "element",
            "name": "credit",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAuthor"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementAuthor": {
            "type": "element",
            "name": "author",
            "attributes": {
                "corresponding": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAffiliation"
                },
                {
                    "ref": "ElementBiography"
                },
                {
                    "ref": "ElementDepartment"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementInstitution"
                },
                {
                    "ref": "ElementLocation"
                },
                {
                    "ref": "ElementPersonName"
                },
                {
                    "ref": "ElementPosition"
                },
                {
                    "ref": "ElementSupport"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBiography": {
            "type": "element",
            "name": "biography",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphsNoNumber"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementSideBySideGroupNoNumber"
                },
                {
                    "ref": "ElementSideBySideNoNumber"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementCopyright": {
            "type": "element",
            "name": "copyright",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementHolder"
                },
                {
                    "ref": "ElementMinilicense"
                },
                {
                    "ref": "ElementShortLicense"
                },
                {
                    "ref": "ElementYear"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementYear": {
            "type": "element",
            "name": "year",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementShortLicense": {
            "type": "element",
            "name": "shortlicense",
            "attributes": {
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementMinilicense": {
            "type": "element",
            "name": "minilicense",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementHolder": {
            "type": "element",
            "name": "holder",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementColophonCredit": {
            "type": "element",
            "name": "credit",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementEntity"
                },
                {
                    "ref": "ElementRole"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementRole": {
            "type": "element",
            "name": "role",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementEntity": {
            "type": "element",
            "name": "entity",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementAbstract": {
            "type": "element",
            "name": "abstract",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementVideo"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementBookFrontMatter": {
            "type": "element",
            "name": "frontmatter",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAcknowledgement"
                },
                {
                    "ref": "ElementBibinfo"
                },
                {
                    "ref": "ElementBiography"
                },
                {
                    "ref": "ElementColophonFront"
                },
                {
                    "ref": "ElementDedication"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPreface"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementTitlePage"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDedication": {
            "type": "element",
            "name": "dedication",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphLined"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementParagraphLined": {
            "type": "element",
            "name": "p",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementLine"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementLine": {
            "type": "element",
            "name": "line",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementColophonFront": {
            "type": "element",
            "name": "colophon",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementColophonItems"
                },
                {
                    "ref": "ElementIndex"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementColophonItems": {
            "type": "element",
            "name": "colophon-items",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSlideshow": {
            "type": "element",
            "name": "slideshow",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementArticleFrontMatter"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementLinedSubtitle"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSlide"
                },
                {
                    "ref": "ElementSlideshowSection"
                },
                {
                    "ref": "ElementSubtitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSubtitle": {
            "type": "element",
            "name": "subtitle",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAbbr"
                },
                {
                    "ref": "ElementAcro"
                },
                {
                    "ref": "ElementAd"
                },
                {
                    "ref": "ElementAlert"
                },
                {
                    "ref": "ElementAm"
                },
                {
                    "ref": "ElementAngles"
                },
                {
                    "ref": "ElementArticletitle"
                },
                {
                    "ref": "ElementAttr"
                },
                {
                    "ref": "ElementBc"
                },
                {
                    "ref": "ElementC"
                },
                {
                    "ref": "ElementCa"
                },
                {
                    "ref": "ElementChord"
                },
                {
                    "ref": "ElementCopyleft"
                },
                {
                    "ref": "ElementCopyrightCharacter"
                },
                {
                    "ref": "ElementCustom"
                },
                {
                    "ref": "ElementDataUrl"
                },
                {
                    "ref": "ElementDblbrackets"
                },
                {
                    "ref": "ElementDblprime"
                },
                {
                    "ref": "ElementDegree"
                },
                {
                    "ref": "ElementDelete"
                },
                {
                    "ref": "ElementDoubleflat"
                },
                {
                    "ref": "ElementDoublesharp"
                },
                {
                    "ref": "ElementEg"
                },
                {
                    "ref": "ElementEllipsis"
                },
                {
                    "ref": "ElementEm"
                },
                {
                    "ref": "ElementEmail"
                },
                {
                    "ref": "ElementEtal"
                },
                {
                    "ref": "ElementEtc"
                },
                {
                    "ref": "ElementFillInText"
                },
                {
                    "ref": "ElementForeign"
                },
                {
                    "ref": "ElementIcon"
                },
                {
                    "ref": "ElementIe"
                },
                {
                    "ref": "ElementInit"
                },
                {
                    "ref": "ElementInsert"
                },
                {
                    "ref": "ElementKbd"
                },
                {
                    "ref": "ElementLangle"
                },
                {
                    "ref": "ElementLatex"
                },
                {
                    "ref": "ElementLdblbracket"
                },
                {
                    "ref": "ElementLq"
                },
                {
                    "ref": "ElementLsq"
                },
                {
                    "ref": "ElementMathInline"
                },
                {
                    "ref": "ElementMdash"
                },
                {
                    "ref": "ElementMidpoint"
                },
                {
                    "ref": "ElementMinus"
                },
                {
                    "ref": "ElementMusicFlat"
                },
                {
                    "ref": "ElementMusicSharp"
                },
                {
                    "ref": "ElementN"
                },
                {
                    "ref": "ElementNatural"
                },
                {
                    "ref": "ElementNb"
                },
                {
                    "ref": "ElementNbsp"
                },
                {
                    "ref": "ElementNdash"
                },
                {
                    "ref": "ElementObelus"
                },
                {
                    "ref": "ElementPermille"
                },
                {
                    "ref": "ElementPf"
                },
                {
                    "ref": "ElementPhonomark"
                },
                {
                    "ref": "ElementPilcrow"
                },
                {
                    "ref": "ElementPlusminus"
                },
                {
                    "ref": "ElementPm"
                },
                {
                    "ref": "ElementPrefigure"
                },
                {
                    "ref": "ElementPretext"
                },
                {
                    "ref": "ElementPrime"
                },
                {
                    "ref": "ElementPs"
                },
                {
                    "ref": "ElementPubtitle"
                },
                {
                    "ref": "ElementQ"
                },
                {
                    "ref": "ElementQuantity"
                },
                {
                    "ref": "ElementRangle"
                },
                {
                    "ref": "ElementRdblbracket"
                },
                {
                    "ref": "ElementRegistered"
                },
                {
                    "ref": "ElementRq"
                },
                {
                    "ref": "ElementRsq"
                },
                {
                    "ref": "ElementScaledeg"
                },
                {
                    "ref": "ElementSectionMark"
                },
                {
                    "ref": "ElementServicemark"
                },
                {
                    "ref": "ElementSolidus"
                },
                {
                    "ref": "ElementSq"
                },
                {
                    "ref": "ElementStale"
                },
                {
                    "ref": "ElementSwungdash"
                },
                {
                    "ref": "ElementTag"
                },
                {
                    "ref": "ElementTage"
                },
                {
                    "ref": "ElementTaxon"
                },
                {
                    "ref": "ElementTerm"
                },
                {
                    "ref": "ElementTex"
                },
                {
                    "ref": "ElementTimeofday"
                },
                {
                    "ref": "ElementTimes"
                },
                {
                    "ref": "ElementTimesignature"
                },
                {
                    "ref": "ElementToday"
                },
                {
                    "ref": "ElementTrademark"
                },
                {
                    "ref": "ElementUrl"
                },
                {
                    "ref": "ElementViz"
                },
                {
                    "ref": "ElementVs"
                },
                {
                    "ref": "ElementWebwork"
                },
                {
                    "ref": "ElementWWVariable"
                },
                {
                    "ref": "ElementXelatex"
                },
                {
                    "ref": "ElementXetex"
                },
                {
                    "ref": "ElementXref"
                }
            ],
            "textChildrenAllowed": true
        },
        "ElementSlideshowSection": {
            "type": "element",
            "name": "section",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSlide"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSlide": {
            "type": "element",
            "name": "slide",
            "attributes": {
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                },
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSubslide"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementUl"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSubslide": {
            "type": "element",
            "name": "subslide",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementDl"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOl"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementUl"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementLinedSubtitle": {
            "type": "element",
            "name": "subtitle",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementLongLine"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementChapter": {
            "type": "element",
            "name": "chapter",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAuthorByline"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSection"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementPart": {
            "type": "element",
            "name": "part",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementChapter"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementTitle"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementDocInfo": {
            "type": "element",
            "name": "docinfo",
            "attributes": {
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementAccessibility"
                },
                {
                    "ref": "ElementAsymptotePreamble"
                },
                {
                    "ref": "ElementAuthorBiographies"
                },
                {
                    "ref": "ElementBlurb"
                },
                {
                    "ref": "ElementDefaults"
                },
                {
                    "ref": "ElementDirectories"
                },
                {
                    "ref": "ElementDocumentId"
                },
                {
                    "ref": "ElementDoenetml"
                },
                {
                    "ref": "ElementInitialism"
                },
                {
                    "ref": "ElementLatexImagePreamble"
                },
                {
                    "ref": "ElementLogo"
                },
                {
                    "ref": "ElementMacros"
                },
                {
                    "ref": "ElementMathPackage"
                },
                {
                    "ref": "ElementPfprefigurePreamble"
                },
                {
                    "ref": "ElementRename"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementRename": {
            "type": "element",
            "name": "rename",
            "attributes": {
                "element": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPfprefigurePreamble": {
            "type": "element",
            "name": "pf:prefigure-preamble",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMathPackage": {
            "type": "element",
            "name": "math-package",
            "attributes": {
                "latex-name": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "mathjax-name": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementMacros": {
            "type": "element",
            "name": "macros",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementLogo": {
            "type": "element",
            "name": "logo",
            "attributes": {
                "source": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "llx": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "lly": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                },
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "pages": {
                    "optional": true,
                    "type": [
                        "\"first\"",
                        "\"all\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLatexImagePreamble": {
            "type": "element",
            "name": "latex-image-preamble",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementInitialism": {
            "type": "element",
            "name": "initialism",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementDoenetml": {
            "type": "element",
            "name": "doenetml",
            "attributes": {
                "version": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementDocumentId": {
            "type": "element",
            "name": "document-id",
            "attributes": {
                "edition": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementDirectories": {
            "type": "element",
            "name": "directories",
            "attributes": {
                "external": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "data": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementDefaults": {
            "type": "element",
            "name": "defaults",
            "attributes": {},
            "children": [
                {
                    "ref": "ElementImages"
                },
                {
                    "ref": "ElementParsons"
                },
                {
                    "ref": "ElementPrograms"
                },
                {
                    "ref": "ElementSlides"
                },
                {
                    "ref": "ElementXrefs"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementXrefs": {
            "type": "element",
            "name": "xrefs",
            "attributes": {
                "text": {
                    "optional": false,
                    "type": [
                        "\"local\"",
                        "\"global\"",
                        "\"hybrid\"",
                        "\"type-local\"",
                        "\"type-global\"",
                        "\"type-hybrid\"",
                        "\"phrase-global\"",
                        "\"phrase-hybrid\"",
                        "\"type-local-title\"",
                        "\"type-global-title\"",
                        "\"title\"",
                        "\"custom\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementSlides": {
            "type": "element",
            "name": "slides",
            "attributes": {
                "valign": {
                    "optional": true,
                    "type": [
                        "\"top\"",
                        "\"middle\"",
                        "\"bottom\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPrograms": {
            "type": "element",
            "name": "programs",
            "attributes": {
                "language": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "compiler-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "download": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "linenumbers": {
                    "optional": true,
                    "type": [
                        "\"yes\"",
                        "\"no\""
                    ]
                },
                "linker-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "interpreter-args": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "timeout": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementParsons": {
            "type": "element",
            "name": "parsons",
            "attributes": {
                "language": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementImages": {
            "type": "element",
            "name": "images",
            "attributes": {
                "width": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "margins": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementBlurb": {
            "type": "element",
            "name": "blurb",
            "attributes": {
                "shelf": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementAuthorBiographies": {
            "type": "element",
            "name": "author-biographies",
            "attributes": {
                "length": {
                    "optional": false,
                    "type": [
                        "\"short\"",
                        "\"long\""
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementAsymptotePreamble": {
            "type": "element",
            "name": "asymptote-preamble",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementAccessibility": {
            "type": "element",
            "name": "accessibility",
            "attributes": {
                "hazards": {
                    "optional": true,
                    "type": [
                        "\"unknown\"",
                        "\"none\"",
                        "\"flashing\"",
                        "\"motion-simulation\"",
                        "\"sound\""
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementEpub"
                },
                {
                    "ref": "ElementSummary"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementSummary": {
            "type": "element",
            "name": "summary",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": true
        },
        "ElementEpub": {
            "type": "element",
            "name": "epub",
            "attributes": {
                "conformance": {
                    "optional": false,
                    "type": [
                        "\"wcag-2.0-a\"",
                        "\"wcag-2.0-aa\"",
                        "\"wcag-2.1-a\"",
                        "\"wcag-2.1-aa\"",
                        "\"wcag-2.2-a\"",
                        "\"wcag-2.2-aa\""
                    ]
                },
                "certifier": {
                    "optional": false,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementPretextRoot": {
            "type": "element",
            "name": "pretext",
            "attributes": {
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementArticle"
                },
                {
                    "ref": "ElementBook"
                },
                {
                    "ref": "ElementDocInfo"
                },
                {
                    "ref": "ElementLetter"
                },
                {
                    "ref": "ElementMemorandum"
                },
                {
                    "ref": "ElementSlideshow"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementMemorandum": {
            "type": "element",
            "name": "memo",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementLetter": {
            "type": "element",
            "name": "letter",
            "attributes": {},
            "children": [],
            "textChildrenAllowed": false
        },
        "ElementBook": {
            "type": "element",
            "name": "book",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementBookBackMatter"
                },
                {
                    "ref": "ElementBookFrontMatter"
                },
                {
                    "ref": "ElementChapter"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementLinedSubtitle"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementPart"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSubtitle"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        },
        "ElementArticle": {
            "type": "element",
            "name": "article",
            "attributes": {
                "xml:id": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "label": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "component": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                },
                "xml:lang": {
                    "optional": true,
                    "type": [
                        "string"
                    ]
                }
            },
            "children": [
                {
                    "ref": "ElementActivity"
                },
                {
                    "ref": "ElementAlgorithm"
                },
                {
                    "ref": "ElementArticleBackMatter"
                },
                {
                    "ref": "ElementArticleFrontMatter"
                },
                {
                    "ref": "ElementAside"
                },
                {
                    "ref": "ElementAssemblage"
                },
                {
                    "ref": "ElementAssumption"
                },
                {
                    "ref": "ElementAudio"
                },
                {
                    "ref": "ElementAxiom"
                },
                {
                    "ref": "ElementBiographical"
                },
                {
                    "ref": "ElementBlockQuote"
                },
                {
                    "ref": "ElementClaim"
                },
                {
                    "ref": "ElementComputation"
                },
                {
                    "ref": "ElementConclusionCompanion"
                },
                {
                    "ref": "ElementConjecture"
                },
                {
                    "ref": "ElementConsole"
                },
                {
                    "ref": "ElementConvention"
                },
                {
                    "ref": "ElementCorollary"
                },
                {
                    "ref": "ElementData"
                },
                {
                    "ref": "ElementDefinition"
                },
                {
                    "ref": "ElementExample"
                },
                {
                    "ref": "ElementExercise"
                },
                {
                    "ref": "ElementExercises"
                },
                {
                    "ref": "ElementExploration"
                },
                {
                    "ref": "ElementFact"
                },
                {
                    "ref": "ElementFigure"
                },
                {
                    "ref": "ElementFigureList"
                },
                {
                    "ref": "ElementFigureListing"
                },
                {
                    "ref": "ElementFigureTable"
                },
                {
                    "ref": "ElementFragment"
                },
                {
                    "ref": "ElementGlossary"
                },
                {
                    "ref": "ElementHandout"
                },
                {
                    "ref": "ElementHeuristic"
                },
                {
                    "ref": "ElementHistorical"
                },
                {
                    "ref": "ElementHypothesis"
                },
                {
                    "ref": "ElementIdentity"
                },
                {
                    "ref": "ElementImageCode"
                },
                {
                    "ref": "ElementImagePG"
                },
                {
                    "ref": "ElementImageRaster"
                },
                {
                    "ref": "ElementIndex"
                },
                {
                    "ref": "ElementInsight"
                },
                {
                    "ref": "ElementIntroductionCompanion"
                },
                {
                    "ref": "ElementInvestigation"
                },
                {
                    "ref": "ElementLemma"
                },
                {
                    "ref": "ElementLinedSubtitle"
                },
                {
                    "ref": "ElementLinedTitle"
                },
                {
                    "ref": "ElementListGenerator"
                },
                {
                    "ref": "ElementNote"
                },
                {
                    "ref": "ElementObjectives"
                },
                {
                    "ref": "ElementObservation"
                },
                {
                    "ref": "ElementOpenconjecture"
                },
                {
                    "ref": "ElementOpenproblem"
                },
                {
                    "ref": "ElementOpenquestion"
                },
                {
                    "ref": "ElementOutcomes"
                },
                {
                    "ref": "ElementParagraph"
                },
                {
                    "ref": "ElementParagraphs"
                },
                {
                    "ref": "ElementPlainTitle"
                },
                {
                    "ref": "ElementPoem"
                },
                {
                    "ref": "ElementPreformatted"
                },
                {
                    "ref": "ElementPrinciple"
                },
                {
                    "ref": "ElementProblem"
                },
                {
                    "ref": "ElementProgram"
                },
                {
                    "ref": "ElementProject"
                },
                {
                    "ref": "ElementProof"
                },
                {
                    "ref": "ElementProposition"
                },
                {
                    "ref": "ElementQuestion"
                },
                {
                    "ref": "ElementReadingQuestions"
                },
                {
                    "ref": "ElementReferences"
                },
                {
                    "ref": "ElementRemark"
                },
                {
                    "ref": "ElementSage"
                },
                {
                    "ref": "ElementSection"
                },
                {
                    "ref": "ElementShortTitle"
                },
                {
                    "ref": "ElementSideBySide"
                },
                {
                    "ref": "ElementSideBySideGroup"
                },
                {
                    "ref": "ElementSolutions"
                },
                {
                    "ref": "ElementSubtitle"
                },
                {
                    "ref": "ElementTabular"
                },
                {
                    "ref": "ElementTechnology"
                },
                {
                    "ref": "ElementTheorem"
                },
                {
                    "ref": "ElementTitle"
                },
                {
                    "ref": "ElementVideo"
                },
                {
                    "ref": "ElementWarning"
                },
                {
                    "ref": "ElementWorksheet"
                }
            ],
            "textChildrenAllowed": false
        }
    }
}