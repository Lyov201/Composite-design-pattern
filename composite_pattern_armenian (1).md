# Composite Pattern

## Composite Pattern-ը ինչ է

**Composite** — structural pattern․ Օբյեկտները կազմակերպում ես **ծառի** տեսքով և աշխատում **մեկ ընդհանուր interface-ով**՝ առանց leaf/composite տարբերակման։

## Ինչ խնդիրը է լուծում

Երբ մոդելը **ծառ է** (օր. `Product` և `Box`, որտեղ `Box`-ը կարող է պարունակել `Product` կամ այլ `Box`), առանց pattern-ի client code-ը լցվում է `if box / if product` և nested ստուգումներով։ Composite-ը **միասնական interface** է տալիս ամբողջ կառուցվածքին։

## Լուծման գաղափարը

Ստեղծում ես **ընդհանուր Component**, որտեղ նույն գործողությունը (օր. `getPrice()`) leaf-ը վերադարձնում է ուղիղ արժեքը, composite-ը՝ **children-ների գումարը** (recursive)։ Ուժը՝ **recursion + polymorphism**։

## Composite-ի հիմնական դերերը

### 1) Component
Ընդհանուր interface՝ tree-ի բոլոր հանգույցների համար։

### 2) Leaf
Տարր **առանց children**․ սովորաբար հիմնական աշխատանքը այստեղ է։

### 3) Composite / Container
Պահում է **children** (leaf կամ composite) և աշխատում է միայն `Component` interface-ով։

### 4) Client
Աշխատում է բոլոր հանգույցների հետ միայն ընդհանուր interface-ի միջոցով։

## Pseudocode-ի իմաստը

Գրաֆիկական editor․ `Graphic` — interface, `Dot`/`Circle` — leaf, `CompoundGraphic` — composite։ `move()`/`draw()` composite-ի վրա **փոխանցվում են** բոլոր children-ին՝ recursive։

## Երբ է պետք օգտագործել

- Կառուցվածքը **tree-like** է
- Կան **պարզ տարրեր** և **container-ներ**
- Պետք է **uniform** API client-ի համար

Եթե code-ը լի է `if file / if folder / if box` տիպի ճյուղերով՝ Composite-ը հավանաբար հարմար է։

## Քայլերը՝ ինչպես կիրառել

1. Հաստատել, որ մոդելը ծառ է  
2. Սահմանել ընդհանուր `Component`  
3. `Leaf` class-ներ պարզ տարրերի համար  
4. `Composite`՝ children `Component` տիպով  
5. Մեթոդներում delegation children-ներին  
6. Անհրաժեշտության դեպքում `add`/`remove`

## Առավելությունները

- Հարմար tree-ի հետ աշխատանք  
- Polymorphism և recursion  
- Նոր տիպեր՝ հաճախ **առանց client code փոխելու**

## Թերությունները

Ընդհանուր interface-ը կարող է **չափազանց լայն** դառնալ, եթե leaf/composite behavior-ները շատ տարբեր են։ Pattern-ը արդյունավետ է, երբ tree-ի տարրերը **գաղափարապես մոտ** են։

## Composite-ի կապը ուրիշ pattern-ների հետ

- **Builder** — բարդ tree կառուցելու համար  
- **Iterator** — tree-ն շրջելու համար  
- **Visitor** — operation ամբողջ ծառի վրա  
- **Flyweight** — shared leaf-երի memory  
- **Decorator** — սովորաբար **մեկ** child + նոր behavior; **Composite** — բազմակի children և արդյունքների ամփոփում

## Դաշտային օրինակներ

### Բանակ
army → division → brigade → … → soldier․ Վերին հրամանը **recursive** է ներքև։

### Ֆայլային համակարգ
`File` = leaf, `Folder` = composite․ Նույն interface (օր. `showSize()`, `delete()`) երկուսի վրա։

### Շինարարություն
`Brick`, `Window`, `Door` — leaf; `Room`, `Floor`, `Building` — composite․ `getCost()` / `renderPlan()` — ամբողջ structure-ի վրա։

## Կենտրոնական միտքը

**Նույն API-ով աշխատել պարզ և բարդ կառուցվածքների հետ** (uniform treatment)։

## Ո՞ր SOLID principle-ն է այստեղ խախտվում

`add()` / `remove()`-ը ընդհանուր `Component`-ում՝ **Interface Segregation (ISP)** խախտում, քանի որ leaf-ը children չունի, բայց ստիպված է «դատարկ» կամ անիմաստ մեթոդներ ունենալ։

## Իսկ ուրիշ SOLID-ների հետ կապ ունի՞

Գլխավոր խախտումը՝ **ISP**․ Ճիշտ Composite հաճախ աջակցում է **OCP**-ին (նոր տիպեր՝ առանց client-ի փոփոխության)։

## Շատ կարճ ամփոփում

**Tree** + **միասնական interface** պարզ և group object-ների համար։

Օրինակներ՝ army, file system, construction։

**ISP** խախտում, եթե leaf-ին պարտադրում ես `add/remove child` ընդհանուր interface-ում։
