// Continuation of the Python course based on prior tutoring topics.
// Lessons are ordered by prerequisites; example output verified with CPython.
const extendedPythonLessons: PythonLesson[] = [
  {
    "slug": "lists",
    "title": "სიები — Lists",
    "subtitle": "რამდენიმე მნიშვნელობა ერთ ობიექტში; ინდექსი, append(), iteration",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "loops"
    ],
    "objectives": [
      "რა არის სია?",
      "ელემენტის დამატება და შეცვლა",
      "for ციკლით ელემენტების გავლა",
      "სია და რეალური ამოცანა"
    ],
    "sections": [
      {
        "heading": "რა არის სია?",
        "paragraphs": [
          "List ინახავს დალაგებულ ელემენტებს. ინდექსი იწყება 0-დან: პირველი ელემენტია items[0], მეორე items[1].",
          "სია შეიძლება შეიცვალოს — მას mutable (ცვალებადი) ტიპი ეწოდება. ელემენტები შეიძლება სხვადასხვა ტიპის იყოს, თუმცა სასწავლო მაგალითში ყველა რიცხვია."
        ],
        "code": "prices = [10, 20, 30]\nprint(prices[0])\nprint(len(prices))",
        "output": "10\n3",
        "note": "ინდექსი 3 ამ სამელემენტიან სიაში IndexError-ს გამოიწვევს."
      },
      {
        "heading": "ელემენტის დამატება და შეცვლა",
        "paragraphs": [
          "append(value) ამატებს ერთ ელემენტს სიის ბოლოში და თვითონ აბრუნებს None-ს. append()-ის შედეგის ახალი სიად მინიჭება შეცდომაა.",
          "ელემენტი შეიძლება ინდექსით შეიცვალოს; ეს მოქმედება ცვლის იმავე სიას."
        ],
        "code": "numbers = [1, 2]\nnumbers.append(3)\nnumbers[0] = 10\nprint(numbers)",
        "output": "[10, 2, 3]",
        "note": "append() და = ახალი სიის შექმნას არ მოითხოვს."
      },
      {
        "heading": "for ციკლით ელემენტების გავლა",
        "paragraphs": [
          "for value in numbers თითოეულ ელემენტს მიმდევრობით იღებს. value ციკლის ცვლადია და არა ინდექსი.",
          "თუ ჯამის დათვლა გინდა, ჯერ შექმენი total = 0 და ყოველ გამეორებაზე დაუმატე value."
        ],
        "code": "numbers = [4, 6, 2]\ntotal = 0\nfor number in numbers:\n    total = total + number\nprint(total)",
        "output": "12",
        "note": "ამ მაგალითში სპეციალურად არ ვიყენებთ sum()-ს, რომ ალგორითმი გაგებული იყოს."
      },
      {
        "heading": "სია და რეალური ამოცანა",
        "paragraphs": [
          "სიის გასავლელად for შესაფერისია. ცარიელ სიაზე ციკლის სხეული არ შესრულდება — total თავდაპირველ 0-ს შეინარჩუნებს.",
          "დამოუკიდებლად განსაზღვრე ნაბიჯები: საიდან იწყება ჯამი, როგორ იზრდება და როდის იბეჭდება."
        ],
        "code": "orders = [15, 25, 5]\ntotal = 0\nfor price in orders:\n    total += price\nprint(total)",
        "output": "45",
        "note": "+= ჩანაწერი ნიშნავს total = total + price-ს."
      }
    ],
    "terms": [
      [
        "List",
        "სია"
      ],
      [
        "Index",
        "ინდექსი — პოზიცია სიაში"
      ],
      [
        "Mutable",
        "ცვალებადი ობიექტი"
      ],
      [
        "append()",
        "ელემენტის დამატება ბოლოში"
      ],
      [
        "Iteration",
        "ციკლის ერთი გავლა"
      ]
    ],
    "questions": [
      {
        "tag": "სია",
        "q": "რომელი ინდექსია პირველი ელემენტი?",
        "code": null,
        "options": [
          "0",
          "1",
          "-2"
        ],
        "answer": 0,
        "why": "Python-ში ინდექსი იწყება 0-დან."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "x = [5]\nx[0] = 7\nprint(x[0])",
        "options": [
          "5",
          "7",
          "შეცდომა"
        ],
        "answer": 1,
        "why": "ელემენტი ინდექსით 0 შეიცვალა."
      },
      {
        "tag": "append",
        "q": "რას აკეთებს append(4)?",
        "code": null,
        "options": [
          "ბოლოში ამატებს 4-ს",
          "ანაცვლებს პირველ ელემენტს",
          "ქმნის tuple-ს"
        ],
        "answer": 0,
        "why": "append ცვლის იმავე სიას."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "total = 0\nfor n in [1,2,3]:\n    total += n\nprint(total)",
        "options": [
          "3",
          "6",
          "[1,2,3]"
        ],
        "answer": 1,
        "why": "ციკლით 1+2+3=6."
      },
      {
        "tag": "შეცდომები",
        "q": "რა ხდება items[3]-ისას, თუ სიის სიგრძე 3-ია?",
        "code": null,
        "options": [
          "ბრუნდება None",
          "IndexError",
          "ბრუნდება ბოლო ელემენტი"
        ],
        "answer": 1,
        "why": "დასაშვები პოზიციებია 0,1,2."
      },
      {
        "tag": "მოდიფიკაცია",
        "q": "რომელი მოქმედება ცვლის არსებულ სიას?",
        "code": null,
        "options": [
          "numbers.append(8)",
          "len(numbers)",
          "print(numbers)"
        ],
        "answer": 0,
        "why": "append არსებულ სიას ამატებს ელემენტს."
      }
    ],
    "practice": {
      "title": "რიცხვების ჯამი სიის გავლით",
      "prompt": "მოცემული სია [10, 20, 5]. for ციკლით დათვალე total და დაბეჭდე 35. არ გამოიყენო sum() და არ დაბეჭდო მზა 35.",
      "starter": "",
      "solution": "numbers = [10, 20, 5]\ntotal = 0\nfor number in numbers:\n    total += number\nprint(total)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "strings",
    "title": "სტრიქონები — Strings",
    "subtitle": "ტექსტი, ინდექსი, სლაისი, სიგრძე და მეთოდები",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "lists"
    ],
    "objectives": [
      "სტრიქონი ტექსტია",
      "ინდექსი და სლაისი",
      "ხშირად გამოყენებული მეთოდები",
      "ტექსტის გავლა ციკლით"
    ],
    "sections": [
      {
        "heading": "სტრიქონი ტექსტია",
        "paragraphs": [
          "str (string) წარმოადგენს სიმბოლოების მიმდევრობას. ბრჭყალები მნიშვნელობის ნაწილის ნაცვლად მის საზღვრებს აღნიშნავს.",
          "სტრიქონს ისევე აქვს ინდექსები, როგორც სიას, მაგრამ მისი სიმბოლოების პირდაპირ შეცვლა არ შეიძლება."
        ],
        "code": "word = \"Python\"\nprint(word[0])\nprint(len(word))",
        "output": "P\n6",
        "note": "str არის immutable — სტრიქონის სიმბოლოს ადგილზე ვერ შევცვლით."
      },
      {
        "heading": "ინდექსი და სლაისი",
        "paragraphs": [
          "text[start:stop] აბრუნებს ნაწილის ახალ სტრიქონს. stop არ შედის შედეგში.",
          "უარყოფითი ინდექსი -1 ბოლო სიმბოლოს აღნიშნავს."
        ],
        "code": "text = \"Python\"\nprint(text[1:4])\nprint(text[-1])",
        "output": "yth\nn",
        "note": "სლაისი ახალ სტრიქონს აბრუნებს; საწყისს არ ცვლის."
      },
      {
        "heading": "ხშირად გამოყენებული მეთოდები",
        "paragraphs": [
          "strip() აშორებს კიდეებზე გამოტოვებებს, lower() ტექსტის ასოებს ქვედა რეგისტრში გადაიყვანს, upper() ზედაში.",
          "მეთოდები აბრუნებს ახალ მნიშვნელობას; საწყისი სტრიქონი უცვლელია."
        ],
        "code": "name = \"  Ana  \"\nclean = name.strip().lower()\nprint(clean)",
        "output": "ana",
        "note": "ამ მაგალითში მეთოდების ჯაჭვს თავიდან ბოლომდე წაიკითხე."
      },
      {
        "heading": "ტექსტის გავლა ციკლით",
        "paragraphs": [
          "for letter in word ყოველი სიმბოლოსთვის განმეორდება.",
          "შემდეგი პრაქტიკა იყენებს მხოლოდ len()-ს, ციკლსა და print()-ს."
        ],
        "code": "text = \"abc\"\nfor ch in text:\n    print(ch)",
        "output": "a\nb\nc",
        "note": "სიმბოლოებიც ერთსიმბოლოიანი სტრიქონებია."
      }
    ],
    "terms": [
      [
        "String",
        "სტრიქონი"
      ],
      [
        "Slice",
        "სლაისი — ნაწილის ამოღება"
      ],
      [
        "Immutable",
        "უცვლელი ობიექტი"
      ],
      [
        "strip()",
        "გამოტოვებების მოცილება კიდეებიდან"
      ],
      [
        "lower()",
        "ქვედა რეგისტრი"
      ]
    ],
    "questions": [
      {
        "tag": "ინდექსი",
        "q": "რომელი სიმბოლოა \"cat\"[0]?",
        "code": null,
        "options": [
          "c",
          "a",
          "t"
        ],
        "answer": 0,
        "why": "ინდექსი ნულიდან იწყება."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print(\"Python\"[1:4])",
        "options": [
          "yt",
          "yth",
          "tho"
        ],
        "answer": 1,
        "why": "ინდექსები 1,2,3 შედის."
      },
      {
        "tag": "ტიპები",
        "q": "შეიძლება text[0] = \"X\"?",
        "code": null,
        "options": [
          "კი",
          "არა, str immutable-ია",
          "მხოლოდ for-ში"
        ],
        "answer": 1,
        "why": "სტრიქონს ადგილზე ვერ შევცვლით."
      },
      {
        "tag": "მეთოდები",
        "q": "რას აკეთებს strip()?",
        "code": null,
        "options": [
          "კიდეებზე გამოტოვებებს აშორებს",
          "ყველა ასოს შლის",
          "რიცხვად გარდაქმნის"
        ],
        "answer": 0,
        "why": "strip კიდეებზე whitespace-ს აშორებს."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print(\"Hello\"[-1])",
        "options": [
          "N",
          "o",
          "P"
        ],
        "answer": 1,
        "why": "-1 ბოლო სიმბოლოა."
      },
      {
        "tag": "სიგრძე",
        "q": "რამდენია len(\"abc\")?",
        "code": null,
        "options": [
          "2",
          "3",
          "4"
        ],
        "answer": 1,
        "why": "სამი სიმბოლოა."
      }
    ],
    "practice": {
      "title": "ტექსტის მოწესრიგება",
      "prompt": "შექმენი name = \"  Nino  \". გაწმინდე strip()-ით, გადაიყვანე lower()-ით და დაბეჭდე nino.",
      "starter": "",
      "solution": "name = \"  Nino  \"\nclean = name.strip().lower()\nprint(clean)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "input-and-conversion",
    "title": "input() და ტიპების გარდაქმნა",
    "subtitle": "მომხმარებლის შეყვანა, str/int/float და ValueError",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "strings"
    ],
    "objectives": [
      "საიდან მოდის input()",
      "int(), float(), str()",
      "კონკატენაცია და არითმეტიკა",
      "შეცდომის გააზრება"
    ],
    "sections": [
      {
        "heading": "საიდან მოდის input()",
        "paragraphs": [
          "input(prompt) ტერმინალში სთხოვს ადამიანს ტექსტის შეყვანას და აბრუნებს str-ს — მაშინაც, თუ შეყვანილია 25.",
          "ბრაუზერის სასწავლო რედაქტორში ინტერაქტიული input ყოველთვის ხელმისაწვდომი არ არის. პრაქტიკაში ჯერ შეყვანილ პასუხს ვამუშავებთ უკვე არსებულ ტექსტურ ცვლადში."
        ],
        "code": "age_text = \"25\"\nprint(type(age_text).__name__)",
        "output": "str",
        "note": "Terminal-ში input(\"რამდენი წლის ხარ? \") ელოდება რეალურ კლავიატურას."
      },
      {
        "heading": "int(), float(), str()",
        "paragraphs": [
          "int(\"25\") აბრუნებს 25-ს როგორც მთელ რიცხვს. float(\"3.5\") — ათწილადს. str(25) — ტექსტს.",
          "თუ int()-ს გადაეცემა ტექსტი, რომელიც ვალიდურ მთელ რიცხვს არ წარმოადგენს, მივიღებთ ValueError-ს."
        ],
        "code": "age = int(\"25\")\nprint(age + 1)\nprint(float(\"3.5\"))",
        "output": "26\n3.5",
        "note": "int() გარდაქმნის ტიპს; მანამდე input-ის პასუხი ტექსტია."
      },
      {
        "heading": "კონკატენაცია და არითმეტიკა",
        "paragraphs": [
          "\"5\" + \"2\" აერთიანებს ტექსტს და იძლევა \"52\"-ს. 5 + 2 კი ითვლის 7-ს.",
          "თუ მონაცემი ციფრებად გჭირდება, ჯერ გადააქციე შესაბამის ტიპში."
        ],
        "code": "a = int(\"5\")\nb = int(\"2\")\nprint(a + b)",
        "output": "7",
        "note": "str + int პირდაპირ TypeError-ია."
      },
      {
        "heading": "შეცდომის გააზრება",
        "paragraphs": [
          "გარდაქმნამდე მომხმარებლის მნიშვნელობა უნდა შემოწმდეს ან შეცდომა დამუშავდეს — try/except მოგვიანებით გვექნება.",
          "ამ ეტაპზე ვიცით, რომ input არის შეყვანა, გარდაქმნა კი ცალკე ნაბიჯია."
        ],
        "code": "number_text = \"12\"\nnumber = int(number_text)\nprint(number * 2)",
        "output": "24",
        "note": "ყველა input-ის მნიშვნელობა ავტომატურად რიცხვი არ ხდება."
      }
    ],
    "terms": [
      [
        "Input",
        "შეყვანა"
      ],
      [
        "Conversion",
        "ტიპის გარდაქმნა"
      ],
      [
        "str",
        "ტექსტური ტიპი"
      ],
      [
        "int",
        "მთელი რიცხვი"
      ],
      [
        "float",
        "ათწილადი"
      ],
      [
        "ValueError",
        "არასწორი მნიშვნელობის შეცდომა"
      ]
    ],
    "questions": [
      {
        "tag": "input",
        "q": "რას აბრუნებს input() ჩვეულებრივ?",
        "code": null,
        "options": [
          "int",
          "str",
          "float"
        ],
        "answer": 1,
        "why": "input ყოველთვის ტექსტურ str-ს აბრუნებს."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print(\"5\" + \"2\")",
        "options": [
          "52",
          "7",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "ტექსტების შეერთება."
      },
      {
        "tag": "გარდაქმნა",
        "q": "რას ნიშნავს int(\"8\")?",
        "code": null,
        "options": [
          "ტექსტი 8",
          "რიცხვი 8",
          "True"
        ],
        "answer": 1,
        "why": "int გარდაქმნის მთელ რიცხვად."
      },
      {
        "tag": "შეცდომა",
        "q": "რა მოხდება int(\"hello\")-ზე?",
        "code": null,
        "options": [
          "0",
          "ValueError",
          "hello"
        ],
        "answer": 1,
        "why": "არასწორი ტექსტის რიცხვად გარდაქმნა ვერ ხერხდება."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print(int(\"5\") + 5)",
        "options": [
          "10",
          "55",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "გარდაქმნის შემდეგ ვკრებთ ორ მთელ რიცხვს."
      },
      {
        "tag": "ინტერპრეტაცია",
        "q": "როდის გვჭირდება float()?",
        "code": null,
        "options": [
          "ათწილადის მისაღებად",
          "განსხვავებული ფაილისთვის",
          "ციკლის გასაჩერებლად"
        ],
        "answer": 0,
        "why": "float რიცხვითი ტიპია ათწილადებისთვის."
      }
    ],
    "practice": {
      "title": "ტექსტი რიცხვად",
      "prompt": "გაქვს first = \"12\" და second = \"8\". გადააქციე int ტიპში, შეკრიბე და დაბეჭდე 20.",
      "starter": "",
      "solution": "first = \"12\"\nsecond = \"8\"\nprint(int(first) + int(second))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "functions",
    "title": "ფუნქციები — def და გამოძახება",
    "subtitle": "პარამეტრები, არგუმენტები, გამოძახება და scope",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "input-and-conversion"
    ],
    "objectives": [
      "რატომ ვქმნით ფუნქციას?",
      "პარამეტრი და არგუმენტი",
      "რამდენიმე პარამეტრი",
      "შეცდომები გამოძახებაში"
    ],
    "sections": [
      {
        "heading": "რატომ ვქმნით ფუნქციას?",
        "paragraphs": [
          "ფუნქცია სახელდებული კოდის ბლოკია, რომელიც განმეორებადი სამუშაოს ორგანიზებაში გვეხმარება. def ქმნის ფუნქციას, მაგრამ მის სხეულს მაშინვე არ ასრულებს.",
          "ფუნქციის გაშვება ხდება სახელის და ფრჩხილების გამოყენებით: greet()."
        ],
        "code": "def greet():\n    print(\"Hello\")\n\ngreet()",
        "output": "Hello",
        "note": "def შექმნაა; greet() გამოძახება."
      },
      {
        "heading": "პარამეტრი და არგუმენტი",
        "paragraphs": [
          "პარამეტრი (parameter) არის ფუნქციის განსაზღვრებაში მითითებული სახელი; არგუმენტი (argument) — კონკრეტული მნიშვნელობა, რომელსაც გამოძახებისას გადავცემთ.",
          "ფუნქციის შიდა name და გარე მნიშვნელობა არ უნდა აგვერიოს."
        ],
        "code": "def greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Ana\")",
        "output": "Hello Ana",
        "note": "განსაზღვრისას name პარამეტრია, გამოძახებისას \"Ana\" — არგუმენტი."
      },
      {
        "heading": "რამდენიმე პარამეტრი",
        "paragraphs": [
          "ფუნქციამ შეიძლება მიიღოს ორი ან მეტი არგუმენტი. შესაბამისობა ჩვეულებრივ პოზიციურია.",
          "სხეულის შეწევა აუცილებელია, როგორც if/for-ის შემთხვევაში."
        ],
        "code": "def add(a, b):\n    print(a + b)\n\nadd(3, 4)",
        "output": "7",
        "note": "ამ ფუნქციას შედეგი ჯერ არ დაუბრუნებია; მხოლოდ დაბეჭდა."
      },
      {
        "heading": "შეცდომები გამოძახებაში",
        "paragraphs": [
          "თუ ფუნქციას ორი აუცილებელი პარამეტრი აქვს და ერთი არგუმენტი გადავეცით, Python TypeError-ს გვაჩვენებს.",
          "ფუნქციის სახელი ბრჭყალებში ჩაწერილი ტექსტი არ არის; greet და \"greet\" სხვადასხვა რამეა."
        ],
        "code": "def show(value):\n    print(value)\n\nshow(10)",
        "output": "10",
        "note": "მომდევნო გაკვეთილში print-სა და return-ს განვასხვავებთ."
      }
    ],
    "terms": [
      [
        "Function",
        "ფუნქცია"
      ],
      [
        "def",
        "ფუნქციის შექმნა"
      ],
      [
        "Parameter",
        "პარამეტრი"
      ],
      [
        "Argument",
        "არგუმენტი"
      ],
      [
        "Call",
        "ფუნქციის გამოძახება"
      ],
      [
        "Scope",
        "სახელების მოქმედების არე"
      ]
    ],
    "questions": [
      {
        "tag": "def",
        "q": "რას აკეთებს def?",
        "code": null,
        "options": [
          "ქმნის ფუნქციას",
          "გაუშვებს სერვერს",
          "ბეჭდავს ტექსტს"
        ],
        "answer": 0,
        "why": "def არის განსაზღვრა."
      },
      {
        "tag": "გამოძახება",
        "q": "როგორ ვიძახებთ greet ფუნქციას?",
        "code": null,
        "options": [
          "greet",
          "greet()",
          "\"greet\""
        ],
        "answer": 1,
        "why": "გამოძახებისას ფრჩხილებია."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "def twice(x):\n    print(x * 2)\ntwice(4)",
        "options": [
          "4",
          "8",
          "არაფერი"
        ],
        "answer": 1,
        "why": "ფუნქციას გადაეცა 4."
      },
      {
        "tag": "პარამეტრი",
        "q": "რა არის name def greet(name)-ში?",
        "code": null,
        "options": [
          "პარამეტრი",
          "არგუმენტი",
          "მოდული"
        ],
        "answer": 0,
        "why": "განმარტებაში მითითებული სახელია."
      },
      {
        "tag": "შეცდომა",
        "q": "ორი აუცილებელი პარამეტრის ფუნქციას ერთი არგუმენტისას რა ემართება?",
        "code": null,
        "options": [
          "TypeError",
          "NameError ყოველთვის",
          "არაფერი"
        ],
        "answer": 0,
        "why": "აუცილებელი არგუმენტი აკლია."
      },
      {
        "tag": "სინტაქსი",
        "q": "როდის სრულდება ფუნქციის სხეული?",
        "code": null,
        "options": [
          "def-ის წაკითხვისთანავე",
          "ფუნქციის გამოძახებისას",
          "ფაილის შენახვისას"
        ],
        "answer": 1,
        "why": "ფუნქცია გამოძახებამდე არ სრულდება."
      }
    ],
    "practice": {
      "title": "ფუნქციის გამოძახება",
      "prompt": "დაწერე ფუნქცია show_total(a, b), რომელიც ბეჭდავს ორი რიცხვის ჯამს. გამოიძახე 7-ითა და 5-ით. Output უნდა იყოს 12.",
      "starter": "",
      "solution": "def show_total(a, b):\n    print(a + b)\n\nshow_total(7, 5)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
  },
  {
    "slug": "return-and-guards",
    "title": "return, შედეგის დაბრუნება და Guard Clauses",
    "subtitle": "print/return-ის განსხვავება, ადრეული დაბრუნება და ვალიდაცია",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "functions"
    ],
    "objectives": [
      "print() არ არის return",
      "return ფუნქციას ასრულებს",
      "ვალიდაცია და რეალური ფუნქცია",
      "შედეგის შემოწმება"
    ],
    "sections": [
      {
        "heading": "print() არ არის return",
        "paragraphs": [
          "print უბრალოდ გამოაქვს მნიშვნელობა; return ფუნქციიდან შედეგს აბრუნებს გამომძახებელ კოდთან.",
          "როდესაც ფუნქციაში return არ არის, მისი დაბრუნებული მნიშვნელობა ჩვეულებრივ None-ია."
        ],
        "code": "def double(x):\n    return x * 2\n\nvalue = double(5)\nprint(value)",
        "output": "10",
        "note": "return-ის შედეგი შეიძლება ცვლადში შევინახოთ ან შემდეგ გამოვიყენოთ."
      },
      {
        "heading": "return ფუნქციას ასრულებს",
        "paragraphs": [
          "return-ის შესრულების შემდეგ იმავე გამოძახების ფუნქციის სხეულში დარჩენილი კოდი აღარ სრულდება.",
          "ადრეული დაბრუნება (guard clause) არასწორ შეყვანას დასაწყისშივე აჩერებს."
        ],
        "code": "def absolute_value(n):\n    if n < 0:\n        return -n\n    return n\n\nprint(absolute_value(-3))",
        "output": "3",
        "note": "Guard Clause კოდს ამარტივებს: არასწორი შემთხვევები თავიდანვე გამოიყოფა."
      },
      {
        "heading": "ვალიდაცია და რეალური ფუნქცია",
        "paragraphs": [
          "withdraw-ის მსგავსი ფუნქცია წინასწარ ამოწმებს, რომ თანხა დადებითია და ბალანსს არ აღემატება.",
          "ერთი პასუხისმგებლობა: სწორ შეყვანაზე დააბრუნოს ახალი ბალანსი; არასწორზე — მაგალითად None."
        ],
        "code": "def withdraw(balance, amount):\n    if amount <= 0:\n        return None\n    if amount > balance:\n        return None\n    return balance - amount\n\nprint(withdraw(100, 30))",
        "output": "70",
        "note": "რეალურ საბანკო სისტემაში დამატებითი წესებია; ეს სასწავლო მაგალითია."
      },
      {
        "heading": "შედეგის შემოწმება",
        "paragraphs": [
          "შეამოწმე ფუნქცია რამდენიმე არგუმენტით, მათ შორის საზღვრული შემთხვევებით.",
          "ფუნქციის მიერ დაბეჭდილი ტექსტი და დაბრუნებული მნიშვნელობა არ გააიგივო."
        ],
        "code": "def calculate_discount(price, percent):\n    return price * (100 - percent) / 100\n\nprint(calculate_discount(200, 10))",
        "output": "180.0",
        "note": "ამ მაგალითში float მიღებულია / გაყოფის შედეგად."
      }
    ],
    "terms": [
      [
        "return",
        "შედეგის დაბრუნება"
      ],
      [
        "None",
        "მნიშვნელობის არქონის ობიექტი"
      ],
      [
        "Guard clause",
        "ადრეული დაბრუნება"
      ],
      [
        "Validation",
        "შეყვანის ვალიდაცია"
      ],
      [
        "Boundary case",
        "საზღვრული შემთხვევა"
      ]
    ],
    "questions": [
      {
        "tag": "return",
        "q": "რა განსხვავებაა return-სა და print-ს შორის?",
        "code": null,
        "options": [
          "return აბრუნებს, print გამოაქვს",
          "ორივე იდენტურია",
          "return მხოლოდ ტექსტზე მუშაობს"
        ],
        "answer": 0,
        "why": "return შედეგს აბრუნებს."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "def double(n):\n    return n * 2\nprint(double(3))",
        "options": [
          "None",
          "6",
          "3"
        ],
        "answer": 1,
        "why": "double(3) აბრუნებს 6-ს."
      },
      {
        "tag": "შეწყვეტა",
        "q": "რა ხდება return-ის შემდეგ?",
        "code": null,
        "options": [
          "ფუნქციის ეს გამოძახება მთავრდება",
          "ციკლი იწყება",
          "ყველა მომდევნო ხაზი სრულდება"
        ],
        "answer": 0,
        "why": "return ასრულებს მიმდინარე გამოძახებას."
      },
      {
        "tag": "guard",
        "q": "რა არის guard clause?",
        "code": null,
        "options": [
          "ადრეული შემოწმება და დაბრუნება",
          "შეცდომის დამალვა",
          "მხოლოდ კომენტარი"
        ],
        "answer": 0,
        "why": "არასწორი შემთხვევა ადრეულ ეტაპზე გამოიყოფა."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "def positive(n):\n    if n <= 0:\n        return None\n    return n\nprint(positive(-1))",
        "options": [
          "None",
          "5",
          "10"
        ],
        "answer": 0,
        "why": "არადებითი შეყვანა შეჩერებულია."
      },
      {
        "tag": "ვალიდაცია",
        "q": "withdraw(100, 120)-ზე რას უნდა აკეთებდეს ვალიდაცია?",
        "code": null,
        "options": [
          "უარყოფითი ბალანსის თავიდან აცილებას",
          "პაროლის დაბეჭდვას",
          "არაფერს"
        ],
        "answer": 0,
        "why": "თანხა ბალანსს არ უნდა აჭარბებდეს."
      }
    ],
    "practice": {
      "title": "დაბრუნებული შედეგი",
      "prompt": "დაწერე ფუნქცია calculate_salary(hours, rate), რომელიც აბრუნებს hours * rate-ს. გამოიძახე (8, 15)-ით და დაბეჭდე დაბრუნებული შედეგი 120.",
      "starter": "",
      "solution": "def calculate_salary(hours, rate):\n    return hours * rate\n\nprint(calculate_salary(8, 15))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions"
  },
  {
    "slug": "dictionaries",
    "title": "ლექსიკონები — Dictionaries",
    "subtitle": "key/value, get(), შეცვლა და iteration",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "return-and-guards"
    ],
    "objectives": [
      "Key და Value",
      "get() და არარსებული გასაღები",
      "მნიშვნელობის შეცვლა",
      "ხშირი შეცდომები"
    ],
    "sections": [
      {
        "heading": "Key და Value",
        "paragraphs": [
          "dict ინახავს key:value წყვილებს. გასაღები (key) უნიკალურია; მასთან დაკავშირებული მნიშვნელობა (value) შეიძლება შეიცვალოს.",
          "სახელების შემთხვევებში ხშირად ვიყენებთ ტექსტურ გასაღებებს."
        ],
        "code": "student = {\"name\": \"Ana\", \"age\": 20}\nprint(student[\"name\"])",
        "output": "Ana",
        "note": "dict არ არის list: წვდომა გასაღებით ხდება."
      },
      {
        "heading": "get() და არარსებული გასაღები",
        "paragraphs": [
          "student[\"missing\"] გამოიწვევს KeyError-ს, ხოლო get(\"missing\") ჩვეულებრივ აბრუნებს None-ს ან მითითებულ ნაგულისხმებ მნიშვნელობას.",
          "შეამოწმე გასაღების არსებობა, სანამ მას გამოიყენებ."
        ],
        "code": "student = {\"name\": \"Ana\"}\nprint(student.get(\"city\", \"unknown\"))",
        "output": "unknown",
        "note": "get უსაფრთხოდ აბრუნებს default მნიშვნელობას, თუ გასაღები არ არსებობს."
      },
      {
        "heading": "მნიშვნელობის შეცვლა",
        "paragraphs": [
          "dict mutable-ია. student[\"age\"] = 21 ცვლის მითითებულ მნიშვნელობას.",
          "items() მეთოდი იძლევა key,value წყვილებს, რაც for ციკლში გამოსადეგია."
        ],
        "code": "scores = {\"Ana\": 8, \"Nino\": 9}\nscores[\"Ana\"] = 10\nfor name, score in scores.items():\n    print(name, score)",
        "output": "Ana 10\nNino 9",
        "note": "ლექსიკონი ინახავს ჩასმის რიგს თანამედროვე Python-ში."
      },
      {
        "heading": "ხშირი შეცდომები",
        "paragraphs": [
          "გასაღებები უნდა იყოს hashable ტიპის. list-ს პირდაპირ dict-ის key-დ ვერ გამოიყენებ.",
          "სწორად შეარჩიე სტრუქტურა: list მიმდევრობისთვის, dict — დასახელებული მონაცემებისთვის."
        ],
        "code": "user = {\"username\": \"ana\", \"active\": True}\nprint(user[\"active\"])",
        "output": "True",
        "note": "bool მნიშვნელობაც შეიძლება ლექსიკონში იყოს."
      }
    ],
    "terms": [
      [
        "Dictionary",
        "ლექსიკონი"
      ],
      [
        "Key",
        "გასაღები"
      ],
      [
        "Value",
        "მნიშვნელობა"
      ],
      [
        "get()",
        "გასაღებით წაკითხვა default-ით"
      ],
      [
        "items()",
        "გასაღები-მნიშვნელობის წყვილები"
      ]
    ],
    "questions": [
      {
        "tag": "dict",
        "q": "რას ინახავს dict?",
        "code": null,
        "options": [
          "key/value წყვილებს",
          "მხოლოდ ინდექსებს",
          "ფაილებს"
        ],
        "answer": 0,
        "why": "ლექსიკონს გასაღებები აქვს."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "user = {\"name\": \"Ana\"}\nprint(user[\"name\"])",
        "options": [
          "Ana",
          "Nino",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "name გასაღების მნიშვნელობაა."
      },
      {
        "tag": "get",
        "q": "რა აბრუნებს get არარსებულ გასაღებზე default-ის გარეშე?",
        "code": null,
        "options": [
          "None",
          "IndexError",
          "-1"
        ],
        "answer": 0,
        "why": "get აბრუნებს None-ს."
      },
      {
        "tag": "შეცდომა",
        "q": "რა შეცდომაა missing key-ით ინდექსაციისას?",
        "code": null,
        "options": [
          "KeyError",
          "SyntaxError",
          "TypeError აუცილებლად"
        ],
        "answer": 0,
        "why": "არარსებული key KeyError-ს იწვევს."
      },
      {
        "tag": "mutable",
        "q": "შეგვიძლია dict-ის მნიშვნელობა შევცვალოთ?",
        "code": null,
        "options": [
          "კი",
          "არა",
          "მხოლოდ tuple-ში"
        ],
        "answer": 0,
        "why": "dict ცვალებადია."
      },
      {
        "tag": "items",
        "q": "რას აბრუნებს items()?",
        "code": null,
        "options": [
          "გასაღებისა და მნიშვნელობის წყვილებს",
          "სიგრძეს",
          "მხოლოდ გასაღებებს"
        ],
        "answer": 0,
        "why": "items იძლევა წყვილებს."
      }
    ],
    "practice": {
      "title": "სტუდენტის მონაცემები",
      "prompt": "შექმენი student ლექსიკონი name=\"Ana\", score=70. score შეცვალე 90-ით და დაბეჭდე 90.",
      "starter": "",
      "solution": "student = {\"name\": \"Ana\", \"score\": 70}\nstudent[\"score\"] = 90\nprint(student[\"score\"])",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "tuples-and-sets",
    "title": "Tuple და Set",
    "subtitle": "უცვლელი მიმდევრობა, უნიკალური ელემენტები",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "dictionaries"
    ],
    "objectives": [
      "Tuple-ის იდეა",
      "Tuple unpacking",
      "Set უნიკალური მნიშვნელობებისთვის",
      "რომელი სტრუქტურა როდის?"
    ],
    "sections": [
      {
        "heading": "Tuple-ის იდეა",
        "paragraphs": [
          "tuple დალაგებული მიმდევრობაა, რომლის ელემენტებს ადგილზე ვერ შეცვლი. ხშირად ვიყენებთ სტაბილური მონაცემების ჯგუფებისთვის.",
          "ერთელემენტიან tuple-ს სჭირდება მძიმე: (5,)."
        ],
        "code": "point = (10, 20)\nprint(point[0])\nprint(len(point))",
        "output": "10\n2",
        "note": "tuple immutable-ია; point[0] = 5 TypeError-ს გამოიწვევს."
      },
      {
        "heading": "Tuple unpacking",
        "paragraphs": [
          "რამდენიმე მნიშვნელობა ცვლადებში ერთდროულად შეგვიძლია გადავანაწილოთ.",
          "რაოდენობა შესაბამისობაში უნდა იყოს — თუ მარცხნივ ორი სახელია, tuple-ში ორი მნიშვნელობა გვჭირდება."
        ],
        "code": "point = (10, 20)\nx, y = point\nprint(x + y)",
        "output": "30",
        "note": "unpacking-ით x და y ცალკე მნიშვნელობებია."
      },
      {
        "heading": "Set უნიკალური მნიშვნელობებისთვის",
        "paragraphs": [
          "set დაუხარისხებელი, უნიკალური ელემენტების კოლექციაა. განმეორებადი მნიშვნელობები ქრება.",
          "რიგს ნუ დაეყრდნობი; დალაგებული Output-ისთვის sorted() გამოიყენე."
        ],
        "code": "numbers = {1, 2, 2, 3}\nprint(sorted(numbers))",
        "output": "[1, 2, 3]",
        "note": "{} ცარიელი dict-ია; ცარიელი set-ისთვის set() გამოიყენე."
      },
      {
        "heading": "რომელი სტრუქტურა როდის?",
        "paragraphs": [
          "List — როდესაც რიგი და ცვლილებები მნიშვნელოვანია. Tuple — როდესაც ელემენტების ჯგუფი სტაბილურია. Set — უნიკალური მნიშვნელობებისთვის. Dict — გასაღებით წვდომისთვის.",
          "არჩევანი განისაზღვრება ამოცანით და არა იმით, რომელი სინტაქსი უფრო მოკლეა."
        ],
        "code": "values = (2, 4, 6)\nprint(values[1])",
        "output": "4",
        "note": "ყველა მათგანს განსხვავებული გარანტიები აქვს."
      }
    ],
    "terms": [
      [
        "Tuple",
        "უცვლელი მიმდევრობა"
      ],
      [
        "Set",
        "უნიკალური ელემენტების კოლექცია"
      ],
      [
        "Unpacking",
        "ელემენტების გადანაწილება"
      ],
      [
        "Hashable",
        "ჰეშირებადი მნიშვნელობა"
      ]
    ],
    "questions": [
      {
        "tag": "tuple",
        "q": "რომელი ტიპია immutable?",
        "code": null,
        "options": [
          "list",
          "tuple",
          "dict"
        ],
        "answer": 1,
        "why": "tuple-ის ელემენტებს ადგილზე ვერ შეცვლი."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "pair = (1, 2)\nprint(pair[1])",
        "options": [
          "2",
          "(1,2)",
          "1"
        ],
        "answer": 0,
        "why": "ინდექსი 1 მეორე ელემენტია."
      },
      {
        "tag": "set",
        "q": "რას აკეთებს set განმეორებით მნიშვნელობებთან?",
        "code": null,
        "options": [
          "უნიკალურს ტოვებს",
          "ყოველთვის ინარჩუნებს დუბლიკატებს",
          "შეცდომას აგდებს"
        ],
        "answer": 0,
        "why": "set დუბლიკატებს არ ინახავს."
      },
      {
        "tag": "syntax",
        "q": "რომელია ერთელემენტიანი tuple?",
        "code": null,
        "options": [
          "(5)",
          "(5,)",
          "[5]"
        ],
        "answer": 1,
        "why": "მძიმე საჭიროა."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print(len({1, 2, 2}))",
        "options": [
          "3",
          "2",
          "შეცდომა"
        ],
        "answer": 1,
        "why": "დუბლიკატი 2 ერთხელ რჩება."
      },
      {
        "tag": "dict",
        "q": "ცარიელი {} რა ტიპისაა?",
        "code": null,
        "options": [
          "set",
          "dict",
          "tuple"
        ],
        "answer": 1,
        "why": "{} არის ცარიელი dict."
      }
    ],
    "practice": {
      "title": "უნიკალური რიცხვები",
      "prompt": "მოცემულია numbers = [1,2,2,3,3]. set-ით უნიკალური რიცხვები აიღე, sorted()-ით დაალაგე და დაბეჭდე [1, 2, 3].",
      "starter": "",
      "solution": "numbers = [1, 2, 2, 3, 3]\nunique = set(numbers)\nprint(sorted(unique))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "references-and-copy",
    "title": "Mutable, Immutable და Copy",
    "subtitle": "რეფერენციები, საერთო ობიექტი და shallow copy",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "tuples-and-sets"
    ],
    "objectives": [
      "სახელი და ობიექტი",
      "Mutation და Reassignment",
      "copy() და list()",
      "Mutable vs Immutable"
    ],
    "sections": [
      {
        "heading": "სახელი და ობიექტი",
        "paragraphs": [
          "Python-ში ცვლადის სახელთან ობიექტი არის დაკავშირებული. ორი სახელი შეიძლება ერთსა და იმავე სიაზე მიუთითებდეს.",
          "ამიტომ b = a ჩვეულებრივ სიას არ აკოპირებს; მხოლოდ იმავე ობიექტთან მეორე სახელს აკავშირებს."
        ],
        "code": "a = [1, 2]\nb = a\nb.append(3)\nprint(a)",
        "output": "[1, 2, 3]",
        "note": "ორივე სახელი იმავე სიის ობიექტზე მიუთითებს."
      },
      {
        "heading": "Mutation და Reassignment",
        "paragraphs": [
          "Mutation ცვლის არსებულ ობიექტს. Reassignment უკავშირებს სახელს ახალ ობიექტს.",
          "ეს ორი რამ განსაკუთრებით საჭიროა ფუნქციებსა და სიებზე მუშაობისას."
        ],
        "code": "a = [1, 2]\nb = a\nb = [9, 9]\nprint(a)",
        "output": "[1, 2]",
        "note": "b-ის ხელახალი მინიჭება a-ს არ ცვლის."
      },
      {
        "heading": "copy() და list()",
        "paragraphs": [
          "a.copy() ქმნის ცალკე ზედაპირულ ასლს (shallow copy). მარტივ ერთდონიან სიაში ცვლილებები ერთმანეთს აღარ აისახება.",
          "მაგრამ შიგნით ჩადგმული mutable ობიექტები shallow copy-ში კვლავ გაზიარებული შეიძლება იყოს."
        ],
        "code": "a = [1, 2]\nb = a.copy()\nb.append(3)\nprint(a)\nprint(b)",
        "output": "[1, 2]\n[1, 2, 3]",
        "note": "შიგნით ჩადგმული სიებისთვის shallow copy საკმარისი ყოველთვის არ არის."
      },
      {
        "heading": "Mutable vs Immutable",
        "paragraphs": [
          "list, dict და set mutable-ია. int, float, str და tuple immutable-ია (თუმცა tuple-ში mutable ობიექტი შეიძლება იდოს).",
          "არ ნიშნავს იმას, რომ ცვლადის სახელი ვერ შეიცვლება; immutable ნიშნავს, რომ კონკრეტულ ობიექტს ადგილზე ვერ შევცვლით."
        ],
        "code": "x = 5\ny = x\ny = 6\nprint(x)",
        "output": "5",
        "note": "int-ის ხელახალი მინიჭება ახალ მნიშვნელობას აკავშირებს."
      }
    ],
    "terms": [
      [
        "Reference",
        "ობიექტთან დაკავშირებული სახელი"
      ],
      [
        "Mutation",
        "არსებული ობიექტის ცვლილება"
      ],
      [
        "Reassignment",
        "ახალი ობიექტის მინიჭება"
      ],
      [
        "Shallow copy",
        "ზედაპირული ასლი"
      ],
      [
        "Aliasing",
        "ერთი ობიექტის რამდენიმე სახელით მითითება"
      ]
    ],
    "questions": [
      {
        "tag": "reference",
        "q": "b = a სიის შემთხვევაში რას ნიშნავს?",
        "code": null,
        "options": [
          "ორივე იმავე ობიექტზე მიუთითებს",
          "სრული deep copy",
          "ორივე tuple ხდება"
        ],
        "answer": 0,
        "why": "მინიჭება ახალ სიას არ ქმნის."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "a = [1]\nb = a\nb.append(2)\nprint(a)",
        "options": [
          "[1]",
          "[1, 2]",
          "[2]"
        ],
        "answer": 1,
        "why": "append ერთი ობიექტის ცვლილებაა."
      },
      {
        "tag": "copy",
        "q": "რას აკეთებს a.copy()?",
        "code": null,
        "options": [
          "ახალ ზედაპირულ ასლს ქმნის",
          "მხოლოდ alias-ს",
          "შლის a-ს"
        ],
        "answer": 0,
        "why": "copy ახალ list ობიექტს ქმნის."
      },
      {
        "tag": "reassignment",
        "q": "b = [9] როცა b = a იყო, a იცვლება?",
        "code": null,
        "options": [
          "არა",
          "კი ყოველთვის",
          "შეცდომაა"
        ],
        "answer": 0,
        "why": "სახელი ახალ სიაზე გადადის."
      },
      {
        "tag": "immutable",
        "q": "რომელია mutable?",
        "code": null,
        "options": [
          "str",
          "int",
          "list"
        ],
        "answer": 2,
        "why": "list ცვალებადია."
      },
      {
        "tag": "nested",
        "q": "shallow copy-ში ჩადგმული სიები შეიძლება გაზიარებული იყოს?",
        "code": null,
        "options": [
          "კი",
          "არა არასოდეს",
          "მხოლოდ float-ზე"
        ],
        "answer": 0,
        "why": "ჩადგმული mutable ობიექტები საერთოა."
      }
    ],
    "practice": {
      "title": "სიის დამოუკიდებელი ასლი",
      "prompt": "a = [10,20]; შექმენი b = a.copy(), დაამატე b-ში 30 და დაბეჭდე a და b ორ ხაზზე.",
      "starter": "",
      "solution": "a = [10, 20]\nb = a.copy()\nb.append(30)\nprint(a)\nprint(b)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "identity-and-equality",
    "title": "==, is და ობიექტის იდენტობა",
    "subtitle": "ტოლობისა და იდენტობის განსხვავება, id()",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "references-and-copy"
    ],
    "objectives": [
      "== ადარებს მნიშვნელობას",
      "is ადარებს იდენტობას",
      "None-ის შემოწმება",
      "პრაქტიკული წესები"
    ],
    "sections": [
      {
        "heading": "== ადარებს მნიშვნელობას",
        "paragraphs": [
          "== ამოწმებს ობიექტების მნიშვნელობით ტოლობას. ორი ცალკე შექმნილი სია შეიძლება ==-ით ტოლი იყოს.",
          "= მინიჭებაა; == შედარება. ნუ გამოიყენებ is-ს რიცხვებისა და ტექსტების მნიშვნელობის შესადარებლად."
        ],
        "code": "a = [1, 2]\nb = [1, 2]\nprint(a == b)",
        "output": "True",
        "note": "ორ სიას ერთი შიგთავსი აქვს."
      },
      {
        "heading": "is ადარებს იდენტობას",
        "paragraphs": [
          "is ამოწმებს, არიან თუ არა ორი სახელი მიბმული ზუსტად ერთსა და იმავე ობიექტზე.",
          "სწორად გაიგე: მსგავსი ან ტოლი ობიექტები ყოველთვის ერთი და იგივე არაა."
        ],
        "code": "a = [1, 2]\nb = [1, 2]\nprint(a is b)",
        "output": "False",
        "note": "b ახალი სიაა, მიუხედავად ერთნაირი მნიშვნელობებისა."
      },
      {
        "heading": "None-ის შემოწმება",
        "paragraphs": [
          "None ერთეული მნიშვნელობაა, ამიტომ მასთან შემოწმებისთვის რეკომენდებულია is None / is not None.",
          "id(obj) კონკრეტული ობიექტის იდენტიფიკატორს აჩვენებს, თუმცა მეხსიერების მისამართზე დაყრდნობა არ შეიძლება უნივერსალურ წესად."
        ],
        "code": "value = None\nprint(value is None)",
        "output": "True",
        "note": "== ტოლობისთვის, is — იდენტობისთვის."
      },
      {
        "heading": "პრაქტიკული წესები",
        "paragraphs": [
          "თუ გინდა შედარება, გამოიყენე ==. თუ გინდა გაიგო ზუსტად იგივე ობიექტზე მიუთითებენ თუ არა, გამოიყენე is.",
          "Python-ის მცირე int/str ობიექტების ქეშირება ზოგჯერ is-ის შედეგზე მოქმედებს; მათზე საიმედო ტოლობის ტესტი მაინც ==-ია."
        ],
        "code": "x = [1]\ny = x\nprint(x == y)\nprint(x is y)",
        "output": "True\nTrue",
        "note": "is-ით მნიშვნელობების შედარებას ერიდე."
      }
    ],
    "terms": [
      [
        "Equality",
        "მნიშვნელობით ტოლობა"
      ],
      [
        "Identity",
        "ობიექტის იდენტობა"
      ],
      [
        "is",
        "იდენტობის ოპერატორი"
      ],
      [
        "==",
        "ტოლობის ოპერატორი"
      ],
      [
        "id()",
        "ობიექტის იდენტიფიკატორი"
      ]
    ],
    "questions": [
      {
        "tag": "==",
        "q": "რას ამოწმებს ==?",
        "code": null,
        "options": [
          "მნიშვნელობით ტოლობას",
          "მხოლოდ მისამართს",
          "მინიჭებას"
        ],
        "answer": 0,
        "why": "== არის ტოლობის შედარება."
      },
      {
        "tag": "is",
        "q": "რას ამოწმებს is?",
        "code": null,
        "options": [
          "ერთსა და იმავე ობიექტზე მითითებას",
          "მსგავს ტექსტს",
          "ფაილის არსებობას"
        ],
        "answer": 0,
        "why": "is იდენტობის ოპერატორია."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "a = [1]\nb = [1]\nprint(a is b)",
        "options": [
          "True",
          "False",
          "Error"
        ],
        "answer": 1,
        "why": "ცალკე სიებია."
      },
      {
        "tag": "None",
        "q": "როგორ შევამოწმოთ None რეკომენდებულად?",
        "code": null,
        "options": [
          "x is None",
          "x == \"None\"",
          "x = None"
        ],
        "answer": 0,
        "why": "None-ს identity-ით ვამოწმებთ."
      },
      {
        "tag": "ოპერატორი",
        "q": "რა განსხვავებაა = და == შორის?",
        "code": null,
        "options": [
          "მინიჭება/ტოლობა",
          "ორივე ტოლობა",
          "ორივე კოპირება"
        ],
        "answer": 0,
        "why": "= არის assignment."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "a = [1]\nb = a\nprint(a is b)",
        "options": [
          "True",
          "False",
          "None"
        ],
        "answer": 0,
        "why": "ერთი და იგივე სიაა."
      }
    ],
    "practice": {
      "title": "ტოლობა და იდენტობა",
      "prompt": "შექმენი a=[1,2], b=[1,2], c=a. დაბეჭდე a==b, a is b, a is c — სამ ხაზზე True, False, True.",
      "starter": "",
      "solution": "a = [1, 2]\nb = [1, 2]\nc = a\nprint(a == b)\nprint(a is b)\nprint(a is c)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "boolean-and-truthiness",
    "title": "bool, and/or/not და Truthy/Falsy",
    "subtitle": "ლოგიკური ოპერატორები, ცარიელი კოლექციები",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "identity-and-equality"
    ],
    "objectives": [
      "bool და პირობა",
      "Truthy და Falsy",
      "not და ვალიდაცია",
      "and/or მაგალითები"
    ],
    "sections": [
      {
        "heading": "bool და პირობა",
        "paragraphs": [
          "True/False გამოიყენება გადაწყვეტილებებში. and ჭეშმარიტია, როცა ორივე პირობა ჭეშმარიტია; or — როცა ერთ-ერთი მაინც. not აბრუნებს პირიქით ბულოვან მნიშვნელობას.",
          "and/or Python-ში ზოგჯერ თავად ოპერანდს აბრუნებს, არა აუცილებლად bool-ს; if-ში შედეგი truthiness-ით მოწმდება."
        ],
        "code": "age = 20\nhas_ticket = True\nprint(age >= 18 and has_ticket)",
        "output": "True",
        "note": "ორივე პირობა True-ა."
      },
      {
        "heading": "Truthy და Falsy",
        "paragraphs": [
          "False, None, 0, 0.0, \"\", [], {}, set() ჩვეულებრივ falsy-ია. ბევრი სხვა მნიშვნელობა truthy-ია.",
          "ამიტომ if items: კარგი გზაა იმის შესამოწმებლად, ცარიელია თუ არა სია."
        ],
        "code": "items = []\nif not items:\n    print(\"ცარიელია\")",
        "output": "ცარიელია",
        "note": "ცარიელი სია False კონტექსტში ფასდება."
      },
      {
        "heading": "not და ვალიდაცია",
        "paragraphs": [
          "not შეგვიძლია გამოვიყენოთ ცარიელი username-ის შესამოწმებლად.",
          "მნიშვნელოვანია კონკრეტული წესები: ცარიელი ტექსტი != მხოლოდ გამოტოვებები; ამისთვის strip() გვჭირდება."
        ],
        "code": "username = \"   \"\nif not username.strip():\n    print(\"შეიყვანე სახელი\")",
        "output": "შეიყვანე სახელი",
        "note": "strip() ასუფთავებს გამოტოვებებს, not ამოწმებს ცარიელობას."
      },
      {
        "heading": "and/or მაგალითები",
        "paragraphs": [
          "ორი პირობა შეიძლება ერთ if-ში გაერთიანდეს. გაიგე მოკლე შემოწმება (short-circuit): Python მეორე ოპერანდს შეიძლება საერთოდ არ შეაფასოს, თუ შედეგი უკვე ცნობილია.",
          "პრაქტიკაში წესები ნათლად ჩამოწერე, შემდეგ კოდით გამოთქვი."
        ],
        "code": "score = 88\nif score >= 80 and score <= 100:\n    print(\"გადალახულია\")",
        "output": "გადალახულია",
        "note": "0 <= score <= 100 ჩანაწერიც შესაძლებელია; მას შემდეგ უკეთ ვისწავლით."
      }
    ],
    "terms": [
      [
        "Boolean",
        "ლოგიკური მნიშვნელობა"
      ],
      [
        "Truthy",
        "ჭეშმარიტად შეფასებადი"
      ],
      [
        "Falsy",
        "მცდარად შეფასებადი"
      ],
      [
        "and",
        "ორივე პირობა"
      ],
      [
        "or",
        "ერთი მაინც"
      ],
      [
        "not",
        "ლოგიკური უარყოფა"
      ]
    ],
    "questions": [
      {
        "tag": "and",
        "q": "True and False რა არის?",
        "code": null,
        "options": [
          "True",
          "False",
          "None"
        ],
        "answer": 1,
        "why": "and ორივეს მოითხოვს."
      },
      {
        "tag": "or",
        "q": "False or True რა არის?",
        "code": null,
        "options": [
          "True",
          "False",
          "0"
        ],
        "answer": 0,
        "why": "ერთი მაინც True-ა."
      },
      {
        "tag": "not",
        "q": "not True რა არის?",
        "code": null,
        "options": [
          "False",
          "True",
          "None"
        ],
        "answer": 0,
        "why": "უარყოფა."
      },
      {
        "tag": "truthy",
        "q": "ცარიელი [] როგორ ფასდება if-ში?",
        "code": null,
        "options": [
          "True",
          "False",
          "შეცდომა"
        ],
        "answer": 1,
        "why": "ცარიელი სია falsy-ია."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "username = \"\"\nif not username:\n    print(\"OK\")\nelse:\n    print(\"NO\")",
        "options": [
          "OK",
          "NO",
          "არაფერი"
        ],
        "answer": 0,
        "why": "not ცარიელ ტექსტზე True-ა."
      },
      {
        "tag": "strip",
        "q": "რატომ ვიყენებთ username.strip()-ს ვალიდაციაში?",
        "code": null,
        "options": [
          "მხოლოდ გამოტოვებების გასაფილტრად",
          "გადავაქციოთ int-ად",
          "სია შევქმნათ"
        ],
        "answer": 0,
        "why": "გამოტოვებები მოცილდება."
      }
    ],
    "practice": {
      "title": "მომხმარებლის სახელის ვალიდაცია",
      "prompt": "username = \"   \". strip() და not-ით დაბეჭდე \"ცარიელია\" თუ შეყვანა მხოლოდ გამოტოვებებია.",
      "starter": "",
      "solution": "username = \"   \"\nif not username.strip():\n    print(\"ცარიელია\")",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "formatting",
    "title": "f-string და რიცხვების ფორმატირება",
    "subtitle": "f\"...\", :.2f, round() და რეალური ფასები",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "boolean-and-truthiness"
    ],
    "objectives": [
      "f-string როდის გვჭირდება?",
      ":.2f რას ნიშნავს?",
      "round და ფორმატის განსხვავება",
      "შეკვეთის მაგალითი"
    ],
    "sections": [
      {
        "heading": "f-string როდის გვჭირდება?",
        "paragraphs": [
          "f-string არის ტექსტის შექმნის მოსახერხებელი გზა, სადაც {expression} ჩასვამს გამოთვლილ მნიშვნელობას. ჯერ საჭიროა ცვლადები, სტრიქონები და ტიპები ვიცოდეთ — სწორედ ამიტომ ამ თემას ახლა ვსწავლობთ.",
          "{}-ში ჩაწერილი გამომსახულება ფასდება; f-string არის სტრიქონის შექმნის სინტაქსი."
        ],
        "code": "name = \"Ana\"\nage = 20\nprint(f\"{name} is {age}\")",
        "output": "Ana is 20",
        "note": "f უნდა ეწეროს უშუალოდ ბრჭყალის წინ."
      },
      {
        "heading": ":.2f რას ნიშნავს?",
        "paragraphs": [
          "ფორმატში :.2f ნიშნავს რიცხვის ჩვენებას ათწილადის შემდეგ ზუსტად ორი ციფრით.",
          "ფორმატირებული ტექსტი დამრგვალებულად ჩანს, მაგრამ თავდაპირველი float არ იცვლება."
        ],
        "code": "price = 12.5\nprint(f\"{price:.2f}\")",
        "output": "12.50",
        "note": ":.2f არის გამოტანის ფორმატი, არა მნიშვნელობის ტიპის შეცვლა."
      },
      {
        "heading": "round და ფორმატის განსხვავება",
        "paragraphs": [
          "round(x, 2) აბრუნებს რიცხვს, ხოლო f\"{x:.2f}\" ტექსტს. Python-ში ბინარული float-ის წარმოდგენის გამო ზოგი დამრგვალება მოულოდნელია.",
          "ფულის ზუსტი გამოთვლებისთვის სერიოზულ პროექტში Decimal ჯობია; აქ მხოლოდ გამოტანის ფორმატს ვსწავლობთ."
        ],
        "code": "value = 3.14159\nprint(round(value, 2))\nprint(f\"{value:.2f}\")",
        "output": "3.14\n3.14",
        "note": "დამრგვალების სავაჭრო წესები ცალკე თემაა."
      },
      {
        "heading": "შეკვეთის მაგალითი",
        "paragraphs": [
          "გავაერთიანოთ ცვლადები, გამრავლება და ფორმატირება ერთ მოკლე პროგრამაში.",
          "შემდეგ თვითონ დაწერე ანალოგიური გამოსავალი და გაიაზრე, რომ f-string-მა მხოლოდ გამოსატანი ტექსტი შექმნა."
        ],
        "code": "price = 7.5\nquantity = 2\ntotal = price * quantity\nprint(f\"Total: {total:.2f}\")",
        "output": "Total: 15.00",
        "note": "ჯერ გამოითვალე, შემდეგ აჩვენე."
      }
    ],
    "terms": [
      [
        "f-string",
        "ფორმატირებადი სტრიქონი"
      ],
      [
        "Format specifier",
        "გამოტანის ფორმატის წესი"
      ],
      [
        ":.2f",
        "ორი ათწილადი ნიშანი"
      ],
      [
        "round()",
        "რიცხვის დამრგვალება"
      ],
      [
        "Decimal",
        "ზუსტი ათწილადი არითმეტიკის ტიპი"
      ]
    ],
    "questions": [
      {
        "tag": "f-string",
        "q": "რა ხდის სტრიქონს f-string-ად?",
        "code": null,
        "options": [
          "ბრჭყალამდე f",
          "{} ტექსტის გარეშე",
          "print-ის წაშლა"
        ],
        "answer": 0,
        "why": "f საჭიროა."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "x = 3.5\nprint(f\"{x:.2f}\")",
        "options": [
          "3.50",
          "3.5",
          "3"
        ],
        "answer": 0,
        "why": ":.2f ორი ათწილადი ადგილია."
      },
      {
        "tag": "ტიპები",
        "q": "f\"{12}\" რა ტიპია?",
        "code": null,
        "options": [
          "str",
          "int",
          "float"
        ],
        "answer": 0,
        "why": "f-string ტექსტს ქმნის."
      },
      {
        "tag": "format",
        "q": ":.2f რას ნიშნავს?",
        "code": null,
        "options": [
          "ორ ათწილად სიმბოლოს",
          "ორის დამატებას",
          "ორი ფაილის გახსნას"
        ],
        "answer": 0,
        "why": "ფორმატის წესი."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "n = 3 * 2\nprint(f\"Total: {n:.2f}\")",
        "options": [
          "Total: 6.00",
          "Total: 6",
          "Error"
        ],
        "answer": 0,
        "why": "3*2=6, ორი ათწილადი."
      },
      {
        "tag": "round",
        "q": "რაში განსხვავდება round(x,2) f-string-ისგან?",
        "code": null,
        "options": [
          "round რიცხვს აბრუნებს",
          "ორივე მხოლოდ string-ია",
          "round მხოლოდ print-ით მუშაობს"
        ],
        "answer": 0,
        "why": "round რიცხვს აბრუნებს."
      }
    ],
    "practice": {
      "title": "ფასის ფორმატირება",
      "prompt": "price=12.5 და quantity=3. გამოთვალე total და დაბეჭდე \"Total: 37.50\" f-string-ით და :.2f ფორმატით.",
      "starter": "",
      "solution": "price = 12.5\nquantity = 3\ntotal = price * quantity\nprint(f\"Total: {total:.2f}\")",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "errors-and-debugging",
    "title": "შეცდომები და Debugging",
    "subtitle": "SyntaxError, NameError, TypeError, ValueError, IndexError",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "formatting"
    ],
    "objectives": [
      "შეცდომის სამი ჯგუფი",
      "ხშირი გამონაკლისები",
      "try/except",
      "დავალების დებაგი"
    ],
    "sections": [
      {
        "heading": "შეცდომის სამი ჯგუფი",
        "paragraphs": [
          "სინტაქსური შეცდომა პროგრამას გაშვებამდე აფერხებს. Runtime error გაშვებისას ჩნდება. ლოგიკური შეცდომა შეიძლება საერთოდ არ აგდებდეს exception-ს, მაგრამ პასუხი მცდარი იყოს.",
          "Traceback ჩვეულებრივ გიჩვენებს ხაზს და შეცდომის ტიპს. ჯერ პირველი სასარგებლო მიზეზი მოძებნე."
        ],
        "code": "x = 10\nprint(x / 2)",
        "output": "5.0",
        "note": "აქ შეცდომა არ არის; / ყოველთვის float-შედეგს იძლევა."
      },
      {
        "heading": "ხშირი გამონაკლისები",
        "paragraphs": [
          "NameError — უცნობი სახელი. TypeError — შეუთავსებელი ტიპი/ოპერაცია. ValueError — მნიშვნელობა შეუსაბამოა. IndexError — პოზიცია საზღვრებს გარეთ.",
          "შეცდომისგან სწავლა კოდის წერის ნაწილია; მათი სახელების ბრმად დამახსოვრებას არ ვითხოვთ."
        ],
        "code": "items = [1, 2]\nprint(items[1])",
        "output": "2",
        "note": "items[2] გამოიწვევდა IndexError-ს."
      },
      {
        "heading": "try/except",
        "paragraphs": [
          "try-ში ვწერთ საეჭვო მოქმედებას, except-ში — კონკრეტული შეცდომის დამუშავებას.",
          "არ გამოიყენო bare except: ყველაფრის დამალვა შეცდომის დიაგნოსტიკას გაართულებს."
        ],
        "code": "try:\n    number = int(\"abc\")\nexcept ValueError:\n    print(\"არ არის რიცხვი\")",
        "output": "არ არის რიცხვი",
        "note": "except ValueError მკაფიოა; ყველა შეცდომის დაჭერა არასასურველია."
      },
      {
        "heading": "დავალების დებაგი",
        "paragraphs": [
          "პრობლემის გამარტივება, print-ით დროებითი დაკვირვება, Traceback-ის წაკითხვა და მოკლე ტესტი — ძირითადი ნაბიჯებია.",
          "კოდის გაშვებისას შეცდომას ყურადღებით წაიკითხე, შემდეგ შეცვალე მხოლოდ შესაბამისი ხაზი და ხელახლა გაუშვი."
        ],
        "code": "numbers = [3, 4]\nprint(numbers[0] + numbers[1])",
        "output": "7",
        "note": "Debugger-იც სასარგებლოა, თუმცა მის გარეშე ძირითადი მიზეზების ძებნა უნდა შეგეძლოს."
      }
    ],
    "terms": [
      [
        "Exception",
        "გამონაკლისი"
      ],
      [
        "Traceback",
        "შეცდომის კვალის ინფორმაცია"
      ],
      [
        "SyntaxError",
        "სინტაქსური შეცდომა"
      ],
      [
        "TypeError",
        "ტიპების შეუთავსებლობა"
      ],
      [
        "ValueError",
        "მნიშვნელობის შეცდომა"
      ],
      [
        "Debugging",
        "შეცდომის ძებნა"
      ]
    ],
    "questions": [
      {
        "tag": "NameError",
        "q": "უცნობი სახელის გამოყენება რას იწვევს?",
        "code": null,
        "options": [
          "NameError",
          "IndexError",
          "ValueError"
        ],
        "answer": 0,
        "why": "სახელი განსაზღვრული არ არის."
      },
      {
        "tag": "ValueError",
        "q": "int(\"abc\") რა შეცდომას იწვევს?",
        "code": null,
        "options": [
          "ValueError",
          "IndexError",
          "SyntaxError"
        ],
        "answer": 0,
        "why": "abc ვალიდური მთელი რიცხვი არაა."
      },
      {
        "tag": "IndexError",
        "q": "სიის არარსებული ინდექსი რა შეცდომაა?",
        "code": null,
        "options": [
          "TypeError",
          "IndexError",
          "NameError"
        ],
        "answer": 1,
        "why": "პოზიცია საზღვარს სცდება."
      },
      {
        "tag": "try",
        "q": "რა არის try/except-ის მიზანი?",
        "code": null,
        "options": [
          "გამონაკლისის მართვა",
          "ყველა კოდის გამოტანა",
          "ციკლის დასაწყისი"
        ],
        "answer": 0,
        "why": "შეცდომის მართვის მექანიზმია."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "try:\n    int(\"x\")\nexcept ValueError:\n    print(\"bad\")",
        "options": [
          "bad",
          "0",
          "Error"
        ],
        "answer": 0,
        "why": "ValueError იჭირება."
      },
      {
        "tag": "debug",
        "q": "თუ პროგრამა მუშაობს, მაგრამ პასუხი არასწორია, რა გვაქვს?",
        "code": null,
        "options": [
          "ლოგიკური შეცდომა",
          "აუცილებლად SyntaxError",
          "არავითარი პრობლემა"
        ],
        "answer": 0,
        "why": "ლოგიკური შეცდომა შეიძლება არ აჩენდეს Exception-ს."
      }
    ],
    "practice": {
      "title": "ValueError-ის დამუშავება",
      "prompt": "try/except ValueError-ით სცადე int(\"hello\") და შეცდომისას დაბეჭდე \"არასწორი რიცხვი\".",
      "starter": "",
      "solution": "try:\n    value = int(\"hello\")\nexcept ValueError:\n    print(\"არასწორი რიცხვი\")",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "algorithms-counting",
    "title": "ალგორითმები — დათვლა, ჯამი, მინიმუმი",
    "subtitle": "ამოცანის დაშლა ნაბიჯებად, sum-ის გარეშე",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "errors-and-debugging"
    ],
    "objectives": [
      "ამოცანის დაშლა",
      "Counter და პირობა",
      "მინიმუმის ძებნა",
      "საზღვრული შემთხვევები"
    ],
    "sections": [
      {
        "heading": "ამოცანის დაშლა",
        "paragraphs": [
          "სანამ კოდს დაწერ, ჩამოწერე შეყვანა (input data), სასურველი შედეგი, შუალედური მდგომარეობა და ნაბიჯები.",
          "მაგალითად, orders სიის თანხების დასაჯამებლად გვჭირდება total=0 და ყოველი თანხის დამატება."
        ],
        "code": "orders = [10, 25, 15]\ntotal = 0\nfor amount in orders:\n    total += amount\nprint(total)",
        "output": "50",
        "note": "ეს არის accumulator-ის კლასიკური ნიმუში."
      },
      {
        "heading": "Counter და პირობა",
        "paragraphs": [
          "სიის ელემენტების დათვლას ყოველთვის len() არ სჭირდება: თუ მხოლოდ კონკრეტულ პირობას აკმაყოფილებენ, დავიწყოთ count=0-ით და გავზარდოთ მხოლოდ შესაბამის შემთხვევაში.",
          "count += 1 არის count = count + 1-ის მოკლე ფორმა."
        ],
        "code": "prices = [50, 100, 150, 90]\ncount = 0\nfor price in prices:\n    if price >= 100:\n        count += 1\nprint(count)",
        "output": "2",
        "note": "განსხვავება: total თანხებს კრებს; count ელემენტებს ითვლის."
      },
      {
        "heading": "მინიმუმის ძებნა",
        "paragraphs": [
          "მინიმუმი ხელით შეგვიძლია ვიპოვოთ: პირველი ელემენტი დავიმახსოვროთ და შემდეგებს შევადაროთ.",
          "ცარიელ სიაზე first element არ არსებობს — ეს ცალკე საზღვრული შემთხვევაა, რომელიც უნდა გადავამოწმოთ."
        ],
        "code": "numbers = [7, 2, 9]\nsmallest = numbers[0]\nfor n in numbers:\n    if n < smallest:\n        smallest = n\nprint(smallest)",
        "output": "2",
        "note": "min() არსებობს, მაგრამ ალგორითმის გაგებისთვის ხელით ვაკეთებთ."
      },
      {
        "heading": "საზღვრული შემთხვევები",
        "paragraphs": [
          "იფიქრე ცარიელ სიაზე, ერთ ელემენტზე, უარყოფით რიცხვებზე და განმეორებით მნიშვნელობებზე.",
          "ფუნქციებად გადატანისას ასეთ შემთხვევებს ცალკე ტესტებს დავუწერთ."
        ],
        "code": "numbers = [-2, 0, 4]\ncount = 0\nfor n in numbers:\n    if n > 0:\n        count += 1\nprint(count)",
        "output": "1",
        "note": "ტესტი მხოლოდ წარმატებულ მაგალითზე არასაკმარისია."
      }
    ],
    "terms": [
      [
        "Algorithm",
        "ალგორითმი"
      ],
      [
        "Accumulator",
        "დამგროვებელი ცვლადი"
      ],
      [
        "Counter",
        "მთვლელი"
      ],
      [
        "Minimum",
        "უმცირესი მნიშვნელობა"
      ],
      [
        "Edge case",
        "საზღვრული შემთხვევა"
      ]
    ],
    "questions": [
      {
        "tag": "total",
        "q": "რა უნდა იყოს total-ის საწყისი მნიშვნელობა ჯამისთვის?",
        "code": null,
        "options": [
          "0",
          "1",
          "None"
        ],
        "answer": 0,
        "why": "ჯამის ნეიტრალური ელემენტია 0."
      },
      {
        "tag": "count",
        "q": "როდის გავზარდოთ count?",
        "code": null,
        "options": [
          "როცა პირობა სრულდება",
          "ყოველი იტერაციისას ყოველთვის",
          "მხოლოდ ბოლოს"
        ],
        "answer": 0,
        "why": "დავთვალოთ შესაბამისები."
      },
      {
        "tag": "ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "prices = [80, 100, 120]\ncount = 0\nfor p in prices:\n    if p >= 100:\n        count += 1\nprint(count)",
        "options": [
          "2",
          "3",
          "1"
        ],
        "answer": 0,
        "why": "100 და 120 აკმაყოფილებს პირობას."
      },
      {
        "tag": "min",
        "q": "მინიმუმის ძებნისას პირველი საწყისი მნიშვნელობა რა შეიძლება იყოს?",
        "code": null,
        "options": [
          "numbers[0] არაცარიელ სიაში",
          "0 ყოველთვის",
          "1000 ყოველთვის"
        ],
        "answer": 0,
        "why": "პირველი რეალური ელემენტი უსაფრთხოა, თუ სია ცარიელი არაა."
      },
      {
        "tag": "edge",
        "q": "რატომ უნდა შემოწმდეს ცარიელი სია?",
        "code": null,
        "options": [
          "ინდექსით წვდომამ შეიძლება IndexError გამოიწვიოს",
          "რადგან Python ჩერდება",
          "რადგან სიები აკრძალულია"
        ],
        "answer": 0,
        "why": "numbers[0] ცარიელ სიაში არ არსებობს."
      },
      {
        "tag": "ალგორითმი",
        "q": "სწორი პირველი ნაბიჯია?",
        "code": null,
        "options": [
          "საჭირო შეყვანისა და შედეგის განსაზღვრა",
          "დაუფიქრებლად კოდის წერა",
          "ყველა ფუნქციის კოპირება"
        ],
        "answer": 0,
        "why": "დაშლა და დაგეგმვა ამარტივებს ამოცანას."
      }
    ],
    "practice": {
      "title": "მაღალი ფასების დათვლა",
      "prompt": "prices=[80,120,100,70]. for და if-ით დათვალე 100-ის ტოლი ან მეტი ფასების რაოდენობა, დაბეჭდე 2.",
      "starter": "",
      "solution": "prices = [80, 120, 100, 70]\ncount = 0\nfor price in prices:\n    if price >= 100:\n        count += 1\nprint(count)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "scope-and-defaults",
    "title": "Scope და ფუნქციის პარამეტრები",
    "subtitle": "ლოკალური/გლობალური სახელები, default და keyword argument",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "algorithms-counting"
    ],
    "objectives": [
      "ლოკალური სახელი",
      "Default parameters",
      "Keyword arguments",
      "ფუნქციის გამოყენებადი დიზაინი"
    ],
    "sections": [
      {
        "heading": "ლოკალური სახელი",
        "paragraphs": [
          "ფუნქციის შიდა პარამეტრები და ლოკალური ცვლადები ფუნქციის შიგნით მუშაობს.",
          "გარე same-name ცვლადის ცვლილება და ფუნქციის ლოკალური სახელის ცვლილება ყოველთვის ერთი და იგივე არ არის."
        ],
        "code": "name = \"outer\"\ndef show():\n    name = \"inner\"\n    print(name)\nshow()\nprint(name)",
        "output": "inner\nouter",
        "note": "ლოკალური name არ ცვლის გარე name-ს."
      },
      {
        "heading": "Default parameters",
        "paragraphs": [
          "პარამეტრს შეგვიძლია მივანიჭოთ ნაგულისხმევი მნიშვნელობა; ასეთ შემთხვევაში არგუმენტის გამოტოვებაც შეიძლება.",
          "მნიშვნელოვანი გაფრთხილება: mutable default, როგორიცაა [], ხშირად მოულოდნელ გაზიარებას იწვევს — პრაქტიკაში None default უსაფრთხოა."
        ],
        "code": "def greet(name=\"friend\"):\n    print(\"Hello\", name)\ngreet()\ngreet(\"Ana\")",
        "output": "Hello friend\nHello Ana",
        "note": "ნაგულისხმევი მნიშვნელობა ფუნქციის განსაზღვრისას ფასდება."
      },
      {
        "heading": "Keyword arguments",
        "paragraphs": [
          "არგუმენტების მითითება სახელებითაც შეიძლება, მაგალითად calculate(rate=10, hours=2).",
          "ასეთი გამოძახება არგუმენტების მნიშვნელობას უფრო გასაგებს ხდის."
        ],
        "code": "def calculate(hours, rate):\n    return hours * rate\nprint(calculate(rate=10, hours=2))",
        "output": "20",
        "note": "პოზიციური და keyword არგუმენტების შერევისას რიგის წესები დაიცავი."
      },
      {
        "heading": "ფუნქციის გამოყენებადი დიზაინი",
        "paragraphs": [
          "კარგ ფუნქციას ჰქონდეს მკაფიო მიზანი, გამოკვეთილი პარამეტრები და პროგნოზირებადი დაბრუნებული მნიშვნელობა.",
          "გაამეორე return/print განსხვავება და შემდეგ პატარა ფუნქცია დამოუკიდებლად დაწერე."
        ],
        "code": "def is_adult(age):\n    return age >= 18\nprint(is_adult(20))",
        "output": "True",
        "note": "bool შეიძლება პირდაპირ return-ით დავაბრუნოთ."
      }
    ],
    "terms": [
      [
        "Scope",
        "სახელების მოქმედების არე"
      ],
      [
        "Local variable",
        "ლოკალური ცვლადი"
      ],
      [
        "Default parameter",
        "ნაგულისხმევი პარამეტრი"
      ],
      [
        "Keyword argument",
        "სახელით გადაცემული არგუმენტი"
      ]
    ],
    "questions": [
      {
        "tag": "scope",
        "q": "ფუნქციის ლოკალური name ავტომატურად ცვლის გარე name-ს?",
        "code": null,
        "options": [
          "არა",
          "კი ყოველთვის",
          "მხოლოდ str-ზე"
        ],
        "answer": 0,
        "why": "ლოკალური სახელი საკუთარ არეშია."
      },
      {
        "tag": "default",
        "q": "რა ხდება არგუმენტის გამოტოვებისას, თუ default აქვს?",
        "code": null,
        "options": [
          "იყენებს default-ს",
          "ყოველთვის SyntaxError",
          "ასრულებს print-ს"
        ],
        "answer": 0,
        "why": "default მოქმედებს."
      },
      {
        "tag": "analyze",
        "q": "რა დაიბეჭდება?",
        "code": "def greet(name=\"friend\"):\n    print(\"Hello\", name)\ngreet()",
        "options": [
          "Hello friend",
          "Hello None",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "default იღებს friend-ს."
      },
      {
        "tag": "keyword",
        "q": "calculate(rate=10, hours=2) არის?",
        "code": null,
        "options": [
          "keyword argument გამოძახება",
          "შეცდომა",
          "სია"
        ],
        "answer": 0,
        "why": "არგუმენტები სახელებითაა."
      },
      {
        "tag": "return",
        "q": "რა ბრუნდება return age >= 18-დან?",
        "code": null,
        "options": [
          "bool",
          "მხოლოდ str",
          "None ყოველთვის"
        ],
        "answer": 0,
        "why": "შედარება bool-ს იძლევა."
      },
      {
        "tag": "mutable default",
        "q": "რატომ ვფრთხილდებით [] default-თან?",
        "code": null,
        "options": [
          "ერთი სია გამოძახებებს შორის შეიძლება გაზიარდეს",
          "სია საერთოდ არ არსებობს",
          "ეს მხოლოდ CSS-ია"
        ],
        "answer": 0,
        "why": "mutable default ერთხელ იქმნება."
      }
    ],
    "practice": {
      "title": "Default არგუმენტი",
      "prompt": "დაწერე def multiply(a, b=2), რომელიც აბრუნებს a*b-ს; დაბეჭდე multiply(6), მოსალოდნელია 12.",
      "starter": "",
      "solution": "def multiply(a, b=2):\n    return a * b\nprint(multiply(6))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "modules-and-venv",
    "title": "Modules, pip და Virtual Environment",
    "subtitle": "import, ტერმინალი, .venv და პაკეტები",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "scope-and-defaults"
    ],
    "objectives": [
      "რა არის Module?",
      "ფაილების ორგანიზება",
      "pip და virtual environment",
      "Python-ის შესრულების ჯაჭვი"
    ],
    "sections": [
      {
        "heading": "რა არის Module?",
        "paragraphs": [
          "Module არის Python-ის კოდის ფაილი, რომლის ფუნქციების/ცვლადების გამოყენება სხვა ფაილშიც შეიძლება.",
          "import math სტანდარტულ ბიბლიოთეკას ამატებს. package — მოდულების ორგანიზების საშუალება."
        ],
        "code": "import math\nprint(math.sqrt(16))",
        "output": "4.0",
        "note": "math სტანდარტული ბიბლიოთეკის მოდულია."
      },
      {
        "heading": "ფაილების ორგანიზება",
        "paragraphs": [
          "პროექტში ხშირად გვაქვს main.py და სხვა მოდულები. მათ სახელებს უნდა მოვერიდოთ სტანდარტული ბიბლიოთეკის სახელებთან დამთხვევა.",
          "მაგალითად, ნუ დაარქმევ საკუთარ ფაილს random.py-ს, თუ import random-ს გამოიყენებ."
        ],
        "code": "from math import pi\nprint(pi > 3)",
        "output": "True",
        "note": "from ... import კონკრეტულ სახელს შემოიტანს."
      },
      {
        "heading": "pip და virtual environment",
        "paragraphs": [
          "pip პაკეტების ინსტალაციის ხელსაწყოა. Virtual Environment იზოლირებს პროექტის დამოკიდებულებებს, რათა სხვა პროექტებს არ შეეშალოთ.",
          "Terminal-ში Windows: py -m venv .venv; macOS: python3 -m venv .venv. ეს ბრძანებები Python სკრიპტში არ ჩაიწერება."
        ],
        "code": "import sys\nprint(sys.version_info.major)",
        "output": "3",
        "note": "pip install გამოიყენე შესაბამისი venv-ის აქტივაციის შემდეგ, არა Python prompt-ში."
      },
      {
        "heading": "Python-ის შესრულების ჯაჭვი",
        "paragraphs": [
          "საწყისი .py კოდი CPython-ში, საჭიროებისამებრ, ბაიტკოდად კომპილირდება და Python-ის ვირტუალურ მანქანაში სრულდება.",
          "PyCharm/VS Code კოდის წერის გარემოებია; პროგრამას Python runtime ასრულებს."
        ],
        "code": "import sys\nprint(sys.platform != \"\")",
        "output": "True",
        "note": "CPython-ის შიდა დეტალები სხვადასხვა იმპლემენტაციაში განსხვავდება."
      }
    ],
    "terms": [
      [
        "Module",
        "მოდული"
      ],
      [
        "Package",
        "პაკეტი"
      ],
      [
        "import",
        "მოდულის ჩატვირთვა"
      ],
      [
        "pip",
        "Python პაკეტების მენეჯერი"
      ],
      [
        "venv",
        "ვირტუალური გარემო"
      ],
      [
        "Bytecode",
        "შუალედური ბაიტკოდი"
      ]
    ],
    "questions": [
      {
        "tag": "import",
        "q": "რას აკეთებს import math?",
        "code": null,
        "options": [
          "მოდულს შემოიტანს",
          "სერვერს უშვებს",
          "ცხრილს ქმნის"
        ],
        "answer": 0,
        "why": "მოდულის ფუნქციებს იყენებ."
      },
      {
        "tag": "venv",
        "q": "რატომ გვჭირდება venv?",
        "code": null,
        "options": [
          "დამოკიდებულებების იზოლაციისთვის",
          "RAM-ის გასაზრდელად",
          "ფოტოებისთვის"
        ],
        "answer": 0,
        "why": "პროექტები ერთმანეთის პაკეტებზე ნაკლებად დამოკიდებულია."
      },
      {
        "tag": "pip",
        "q": "რისთვის გამოიყენება pip?",
        "code": null,
        "options": [
          "Python პაკეტებისთვის",
          "CSS კომპილაციისთვის",
          "Git commit-ისთვის"
        ],
        "answer": 0,
        "why": "pip ინსტალაციის ხელსაწყოა."
      },
      {
        "tag": "analyze",
        "q": "რა დაიბეჭდება?",
        "code": "import math\nprint(math.sqrt(16))",
        "options": [
          "4.0",
          "16",
          "2"
        ],
        "answer": 0,
        "why": "sqrt(16)=4.0."
      },
      {
        "tag": "editor",
        "q": "რა ასრულებს საბოლოოდ Python კოდს?",
        "code": null,
        "options": [
          "Python runtime",
          "მხოლოდ VS Code-ის ფერები",
          "GitHub"
        ],
        "answer": 0,
        "why": "IDE შემსრულებლის ნაცვლად არ მუშაობს."
      },
      {
        "tag": "command",
        "q": "macOS-ზე venv შექმნის ტიპური ბრძანებაა?",
        "code": null,
        "options": [
          "python3 -m venv .venv",
          "npm run build",
          ".venv print"
        ],
        "answer": 0,
        "why": "python3-ის მოდულით იქმნება გარემო."
      }
    ],
    "practice": {
      "title": "სტანდარტული მოდული",
      "prompt": "import math-ით გამოითვალე math.sqrt(81) და დაბეჭდე 9.0.",
      "starter": "",
      "solution": "import math\nprint(math.sqrt(81))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "interview-python",
    "title": "Python გასაუბრების საფუძვლები",
    "subtitle": "Duck typing, ტიპების სისტემა, შეცდომების ანალიზი",
    "duration": "45–75 წუთი (პრაქტიკის ჩათვლით)",
    "prerequisites": [
      "modules-and-venv"
    ],
    "objectives": [
      "Dynamic და Strong typing",
      "Duck typing",
      "Mutable vs Immutable გასაუბრებაში",
      "შეკითხვაზე აზროვნება"
    ],
    "sections": [
      {
        "heading": "Dynamic და Strong typing",
        "paragraphs": [
          "Python დინამიკურად ტიპიზებულია: სახელი თვითონ ტიპს არ ინახავს მუდმივად; ტიპი ობიექტს ეკუთვნის და სახელთან სხვა ტიპის მნიშვნელობის დაკავშირება შეგვიძლია.",
          "Strong typing-ს ერთი უნივერსალური ფორმალური საზომი არ აქვს, მაგრამ Python, მაგალითად, str+int-ს ავტომატურად არ აერთიანებს; ის TypeError-ს იძლევა."
        ],
        "code": "value = 10\nvalue = \"ten\"\nprint(value)",
        "output": "ten",
        "note": "დინამიკური ტიპიზაცია არ ნიშნავს ყველა ტიპის ურევლად გაერთიანებას."
      },
      {
        "heading": "Duck typing",
        "paragraphs": [
          "Duck typing-ის იდეაა, რომ მნიშვნელობა ხშირად მისი შესაძლო ქცევით ფასდება, არა წინასწარ მითითებული კლასით.",
          "მაგალითად, ფუნქცია შეიძლება მუშაობდეს ნებისმიერ ობიექტზე, რომელსაც len() აქვს, როგორიცაა str ან list."
        ],
        "code": "def length_of(item):\n    return len(item)\nprint(length_of(\"abc\"))\nprint(length_of([1, 2]))",
        "output": "3\n2",
        "note": "პროტოკოლზე ორიენტირებული მუშაობაა, არა ტიპების არარსებობა."
      },
      {
        "heading": "Mutable vs Immutable გასაუბრებაში",
        "paragraphs": [
          "ახსენე: list mutable, tuple immutable, str immutable; copy და aliasing მნიშვნელოვნად განსხვავდება.",
          "== ადარებს მნიშვნელობებს; is — ობიექტის იდენტობას. საჭიროებისას მოიყვანე პატარა მაგალითი."
        ],
        "code": "a = [1]\nb = a\nprint(a is b)",
        "output": "True",
        "note": "სწორი მოკლე პასუხი განმარტებით და კოდით უკეთესია დაზეპირებაზე."
      },
      {
        "heading": "შეკითხვაზე აზროვნება",
        "paragraphs": [
          "გასაუბრებაზე ახსენი, რა ხდება კოდის თითოეულ ხაზზე, განსაზღვრე Output და მოიყვანე უარყოფითი/საზღვრული შემთხვევა.",
          "საკმარისი არ არის სწორი პასუხის მონიშვნა — უნდა შეგეძლოს საკუთარი სიტყვებით ახსნა."
        ],
        "code": "def check(values):\n    return bool(values)\nprint(check([]))",
        "output": "False",
        "note": "მეტი კოდით შემოწმება საუკეთესო პრაქტიკაა."
      }
    ],
    "terms": [
      [
        "Dynamic typing",
        "დინამიკური ტიპიზაცია"
      ],
      [
        "Strong typing",
        "ტიპების მკაცრი გამიჯვნის ქცევა"
      ],
      [
        "Duck typing",
        "ქცევაზე დაფუძნებული გამოყენება"
      ],
      [
        "Protocol",
        "მოთხოვნილი ინტერფეისი/ქცევა"
      ],
      [
        "Interview",
        "ტექნიკური გასაუბრება"
      ]
    ],
    "questions": [
      {
        "tag": "typing",
        "q": "დინამიკური ტიპიზაცია რას ნიშნავს?",
        "code": null,
        "options": [
          "სახელს ახალი ტიპის მნიშვნელობაც შეიძლება მიენიჭოს",
          "ყველაფერი int-ია",
          "არ არსებობს ტიპები"
        ],
        "answer": 0,
        "why": "ტიპი ობიექტს ეკუთვნის."
      },
      {
        "tag": "strong",
        "q": "\"a\" + 2 რას იწვევს?",
        "code": null,
        "options": [
          "TypeError",
          "a2",
          "0"
        ],
        "answer": 0,
        "why": "str და int + ით პირდაპირ არ ერთიანდება."
      },
      {
        "tag": "duck",
        "q": "Duck typing-ში რაზეა აქცენტი?",
        "code": null,
        "options": [
          "მოთხოვნილ ქცევაზე",
          "ფაილის გაფართოებაზე",
          "კოდის ფერზე"
        ],
        "answer": 0,
        "why": "ობიექტს შესაბამისი ოპერაცია უნდა შეეძლოს."
      },
      {
        "tag": "analyze",
        "q": "რა დაიბეჭდება?",
        "code": "print(len(\"abc\"))\nprint(len([1,2]))",
        "options": [
          "3\n2",
          "3 და 3",
          "Error"
        ],
        "answer": 0,
        "why": "len მუშაობს ორივეზე."
      },
      {
        "tag": "identity",
        "q": "is რისი შემოწმებაა?",
        "code": null,
        "options": [
          "იდენტობის",
          "მნიშვნელობით ტოლობის",
          "ტიპის გარდაქმნის"
        ],
        "answer": 0,
        "why": "is ამოწმებს ერთ ობიექტს."
      },
      {
        "tag": "immutability",
        "q": "რომელი immutable-ია?",
        "code": null,
        "options": [
          "str",
          "list",
          "dict"
        ],
        "answer": 0,
        "why": "str უცვლელია."
      }
    ],
    "practice": {
      "title": "Duck typing ფუნქცია",
      "prompt": "დაწერე ფუნქცია show_length(item), რომელიც აბრუნებს len(item)-ს; დაბეჭდე show_length(\"Python\") — უნდა იყოს 6.",
      "starter": "",
      "solution": "def show_length(item):\n    return len(item)\nprint(show_length(\"Python\"))",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/"
  }
] as PythonLesson[];
export type LessonSection = {heading:string; paragraphs:string[]; code:string|null; output:string|null; note:string|null};
export type CheckQuestion = {tag:string;q:string;code?:string;options:string[];answer:number;why:string};
export type PythonLesson = {slug:string;title:string;subtitle:string;duration:string;prerequisites:string[];objectives:string[];sections:LessonSection[];terms:string[][];questions:CheckQuestion[];practice:{title:string;prompt:string;starter:string;solution:string;type:string;expectedOutput?:string};source:string};
const advancedPythonLessons: PythonLesson[] = [
  {
    "slug": "comprehensions",
    "title": "List/Dict/Set Comprehensions",
    "subtitle": "კოლექციების შექმნის მოკლე და წაკითხვადი ფორმები",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "lists"
    ],
    "objectives": [
      "რატომ გვჭირდება comprehension?",
      "ფილტრაცია if-ით",
      "Dictionary და Set"
    ],
    "sections": [
      {
        "heading": "რატომ გვჭირდება comprehension?",
        "paragraphs": [
          "სია ხშირად იქმნება არსებული მონაცემების გარდაქმნით. ჯერ ჩვეულებრივი for-ით გააკეთე იგივე, შემდეგ შედარებისთვის გამოიყენე comprehension.",
          "[expression for item in iterable] ქმნის ახალ სიას და თავდაპირველს არ ცვლის."
        ],
        "code": "numbers = [1, 2, 3]\nsquares = [n * n for n in numbers]\nprint(squares)",
        "output": "[1, 4, 9]",
        "note": "შიგნით n * n არის ახალი ელემენტის გამოსათვლელი გამოხატულება."
      },
      {
        "heading": "ფილტრაცია if-ით",
        "paragraphs": [
          "Comprehension-ში if არჩევს იმ ელემენტებს, რომლებიც პირობას აკმაყოფილებს.",
          "ეს არ არის ჩვეულებრივი if/else ბლოკი; საბოლოო შედეგი ახალი კოლექციაა."
        ],
        "code": "numbers = [1, 2, 3, 4, 5]\nevens = [n for n in numbers if n % 2 == 0]\nprint(evens)",
        "output": "[2, 4]",
        "note": "რთული ლოგიკისას ჩვეულებრივი for უფრო წაკითხვადია."
      },
      {
        "heading": "Dictionary და Set",
        "paragraphs": [
          "Dictionary comprehension ქმნის key:value წყვილებს; set comprehension კი უნიკალურ მნიშვნელობებს.",
          "Set დალაგების გარანტიას არ იძლევა, ამიტომ შედეგის შედარებისას საჭიროებისამებრ გამოიყენე sorted()."
        ],
        "code": "words = [\"cat\", \"dog\", \"cat\"]\nlengths = {w: len(w) for w in words}\nprint(lengths[\"dog\"])\nprint(sorted({len(w) for w in words}))",
        "output": "3\n[3]",
        "note": "გასაღებების დუბლირებისას dictionary-ში ბოლო მნიშვნელობა რჩება."
      }
    ],
    "terms": [
      [
        "Comprehension",
        "კოლექციის აგების მოკლე სინტაქსი"
      ],
      [
        "Expression",
        "გამოხატულება"
      ],
      [
        "Filter",
        "ფილტრი"
      ]
    ],
    "questions": [
      {
        "tag": "სინტაქსი",
        "q": "რომელი ქმნის ახალ სიას?",
        "code": null,
        "options": [
          "[n*n for n in nums]",
          "n*n in nums",
          "nums.append(n*n) for n"
        ],
        "answer": 0,
        "why": "სწორი ფორმაა [expression for item in iterable]."
      },
      {
        "tag": "კოდის ანალიზი",
        "q": "რა დაიბეჭდება?",
        "code": "print([n for n in [1,2,3,4] if n % 2 == 0])",
        "options": [
          "[2, 4]",
          "[1, 2]",
          "[1, 2, 3, 4]"
        ],
        "answer": 0,
        "why": "ფილტრი ტოვებს ლუწებს."
      },
      {
        "tag": "კონცეფცია",
        "q": "ცვლის თუ არა comprehension არსებულ სიას?",
        "code": null,
        "options": [
          "კი",
          "არა, ქმნის ახალ კოლექციას",
          "ყოველთვის აცარიელებს"
        ],
        "answer": 1,
        "why": "სიაზე გამოყენებული comprehension ქმნის ახალ სიას."
      },
      {
        "tag": "Dictionary",
        "q": "რომელია სწორი dictionary comprehension?",
        "code": null,
        "options": [
          "{n: n*n for n in [1,2]}",
          "[n: n*n for n in [1,2]]",
          "{for n in [1,2]}"
        ],
        "answer": 0,
        "why": "Dictionary-ში საჭიროა გასაღები და მნიშვნელობა."
      }
    ],
    "practice": {
      "title": "ლუწი რიცხვების კვადრატები",
      "prompt": "გაქვს numbers = [1,2,3,4,5,6]. comprehension-ით შექმენი squared_evens და დაბეჭდე სია.",
      "starter": "",
      "solution": "numbers = [1, 2, 3, 4, 5, 6]\nsquared_evens = [n * n for n in numbers if n % 2 == 0]\nprint(squared_evens)",
      "type": "code",
      "expectedOutput": "[4, 16, 36]"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "oop-classes",
    "title": "OOP I — კლასი და ობიექტი",
    "subtitle": "class, __init__, self და მეთოდები",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "functions"
    ],
    "objectives": [
      "კლასი და ობიექტი",
      "კონსტრუქტორი და self",
      "მეთოდები და მდგომარეობა"
    ],
    "sections": [
      {
        "heading": "კლასი და ობიექტი",
        "paragraphs": [
          "Class არის მონაცემებისა და ქცევის საერთო აღწერა; object/instance არის ამ კლასის კონკრეტული ეგზემპლარი.",
          "Python-ში მეთოდი ჩვეულებრივი ფუნქციის მსგავსია, რომელიც კლასის შიგნითაა აღწერილი."
        ],
        "code": "class Student:\n    pass\n\ns = Student()\nprint(isinstance(s, Student))",
        "output": "True",
        "note": "კლასი და ობიექტი ერთმანეთში არ აგერიოს."
      },
      {
        "heading": "კონსტრუქტორი და self",
        "paragraphs": [
          "__init__ იძახება ახალი ობიექტის შექმნისას, რათა მისი საწყისი მდგომარეობა მოამზადოს.",
          "self მიუთითებს იმ კონკრეტულ ობიექტზე, რომლის მეთოდიც გამოიძახეს."
        ],
        "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student(\"Ana\")\nprint(s.name)",
        "output": "Ana",
        "note": "__init__ თვითონ არ აბრუნებს სასურველ მნიშვნელობას; აბრუნებს None-ს."
      },
      {
        "heading": "მეთოდები და მდგომარეობა",
        "paragraphs": [
          "Instance method წვდომას იღებს ობიექტის ატრიბუტებზე self-ის საშუალებით.",
          "მეთოდმა შეიძლება შეცვალოს მდგომარეობა ან გამოთვალოს შედეგი."
        ],
        "code": "class Counter:\n    def __init__(self):\n        self.value = 0\n    def increase(self):\n        self.value += 1\n\nc = Counter()\nc.increase()\nprint(c.value)",
        "output": "1",
        "note": "მოქმედების შესასრულებლად მეთოდი ფრჩხილებით გამოიძახე."
      }
    ],
    "terms": [
      [
        "Class",
        "კლასი"
      ],
      [
        "Instance",
        "კლასის ეგზემპლარი"
      ],
      [
        "self",
        "მიმდინარე ობიექტის მითითება"
      ]
    ],
    "questions": [
      {
        "tag": "OOP",
        "q": "რას აღწერს class?",
        "code": null,
        "options": [
          "ობიექტების ტიპს/შაბლონს",
          "მხოლოდ ციკლს",
          "ფაილს"
        ],
        "answer": 0,
        "why": "კლასი აერთიანებს მონაცემებსა და ქცევას."
      },
      {
        "tag": "self",
        "q": "რას ნიშნავს self მეთოდში?",
        "code": null,
        "options": [
          "მიმდინარე ობიექტს",
          "ყველა კლასს",
          "ბიბლიოთეკას"
        ],
        "answer": 0,
        "why": "self მიუთითებს კონკრეტულ instance-ზე."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "class Box:\n    def __init__(self):\n        self.n = 4\n    def inc(self):\n        self.n += 1\nb = Box()\nb.inc()\nprint(b.n)",
        "options": [
          "5",
          "0",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "increase ზრდის value-ს ერთი ერთეულით."
      },
      {
        "tag": "მეთოდები",
        "q": "როგორ გამოიძახებ ობიექტის method-ს?",
        "code": null,
        "options": [
          "obj.method()",
          "obj method",
          "method.obj"
        ],
        "answer": 0,
        "why": "მეთოდი გამოიძახება ობიექტის სახელით და ფრჩხილებით."
      }
    ],
    "practice": {
      "title": "წიგნის ობიექტი",
      "prompt": "შექმენი Book კლასი title-ით და pages-ით და მეთოდი summary(), რომელიც აბრუნებს სათაურს და გვერდების რაოდენობას ფორმატით: Python: 120.",
      "starter": "",
      "solution": "class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\n    def summary(self):\n        return f\"{self.title}: {self.pages}\"\n\nbook = Book(\"Python\", 120)\nprint(book.summary())",
      "type": "code",
      "expectedOutput": "Python: 120"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "oop-inheritance",
    "title": "OOP II — მემკვიდრეობა და პოლიმორფიზმი",
    "subtitle": "Inheritance, override, super, composition",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "oop-classes"
    ],
    "objectives": [
      "Inheritance",
      "Method override",
      "პოლიმორფიზმი და Composition"
    ],
    "sections": [
      {
        "heading": "Inheritance",
        "paragraphs": [
          "შვილ კლასი შეიძლება მემკვიდრეობით იღებდეს მშობელი კლასის მეთოდებს.",
          "ეს გამოსადეგია when truly an is-a relationship; მხოლოდ კოდის შემცირებისთვის მემკვიდრეობა ყოველთვის კარგი არაა."
        ],
        "code": "class Animal:\n    def sound(self):\n        return \"...\"\n\nclass Cat(Animal):\n    pass\nprint(Cat().sound())",
        "output": "...",
        "note": "Cat მემკვიდრეობით იღებს sound-ს."
      },
      {
        "heading": "Method override",
        "paragraphs": [
          "შვილ კლასში იმავე სახელის მეთოდი ცვლის მშობლის ვერსიას.",
          "super() საშუალებას გვაძლევს მშობელი კლასის მეთოდი გამოვიძახოთ."
        ],
        "code": "class Animal:\n    def sound(self):\n        return \"unknown\"\nclass Dog(Animal):\n    def sound(self):\n        return \"woof\"\nprint(Dog().sound())",
        "output": "woof",
        "note": "Override არის განსხვავებული რეალიზაცია ერთსა და იმავე ინტერფეისზე."
      },
      {
        "heading": "პოლიმორფიზმი და Composition",
        "paragraphs": [
          "სხვადასხვა ობიექტს შეიძლება ერთნაირი მეთოდის სახელი ჰქონდეს, მიუხედავად იმისა, აქვთ თუ არა საერთო მშობელი.",
          "Composition ნიშნავს ობიექტის შიგნით სხვა ობიექტის გამოყენებას; ხშირად ნაკლებად ხისტია ვიდრე ღრმა მემკვიდრეობა."
        ],
        "code": "class Cat:\n    def sound(self):\n        return \"meow\"\nclass Dog:\n    def sound(self):\n        return \"woof\"\nfor animal in [Cat(), Dog()]:\n    print(animal.sound())",
        "output": "meow\nwoof",
        "note": "Python-ში duck typing-ის არსია ქცევა და არა მხოლოდ ტიპის მემკვიდრეობა."
      }
    ],
    "terms": [
      [
        "Inheritance",
        "მემკვიდრეობა"
      ],
      [
        "Override",
        "მეთოდის გადაფარვა"
      ],
      [
        "Composition",
        "ობიექტების შემადგენლობა"
      ]
    ],
    "questions": [
      {
        "tag": "Inheritance",
        "q": "რას იღებს შვილ კლასი მშობლისგან?",
        "code": null,
        "options": [
          "ხელმისაწვდომ მეთოდებსა და ატრიბუტებს",
          "მხოლოდ ცვლადის სახელს",
          "არაფერს"
        ],
        "answer": 0,
        "why": "შვილ კლასს შეუძლია მშობლის მეთოდების გამოყენება."
      },
      {
        "tag": "Override",
        "q": "რა არის override?",
        "code": null,
        "options": [
          "მშობლის მეთოდის ჩანაცვლება",
          "კოდის წაშლა",
          "ახალი ცვლადი"
        ],
        "answer": 0,
        "why": "შვილ კლასში იგივე სახელის მეთოდი სხვა ქცევას განსაზღვრავს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "class A:\n    def f(self):\n        return \"A\"\nclass B(A):\n    def f(self):\n        return \"B\"\nprint(B().f())",
        "options": [
          "B",
          "A",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "B.f მეთოდი ფარავს A.f-ს."
      },
      {
        "tag": "Duck typing",
        "q": "Python-ში duck typing რას უსვამს ხაზს?",
        "code": null,
        "options": [
          "ობიექტის გამოყენებად ქცევას",
          "მხოლოდ კლასის სახელს",
          "ფაილის გაფართოებას"
        ],
        "answer": 0,
        "why": "შესაბამისი მეთოდების არსებობა ხშირად საკმარისია."
      }
    ],
    "practice": {
      "title": "ორი ფიგურის ფართობი",
      "prompt": "შექმენი Rectangle და Square კლასები, ორივეს ჰქონდეს area() მეთოდი. Rectangle(3,4) და Square(5) ფართობები დაბეჭდე.",
      "starter": "",
      "solution": "class Rectangle:\n    def __init__(self, width, height):\n        self.width, self.height = width, height\n    def area(self):\n        return self.width * self.height\n\nclass Square:\n    def __init__(self, side):\n        self.side = side\n    def area(self):\n        return self.side * self.side\n\nprint(Rectangle(3, 4).area())\nprint(Square(5).area())",
      "type": "code",
      "expectedOutput": "12\n25"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "files-pathlib",
    "title": "ფაილებთან მუშაობა — pathlib და with",
    "subtitle": "ფაილის კითხვა/ჩაწერა, encoding და რესურსის დახურვა",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "errors-and-debugging"
    ],
    "objectives": [
      "ფაილის გზა და pathlib",
      "with open()",
      "წაკითხვა, ჩაწერა, append"
    ],
    "sections": [
      {
        "heading": "ფაილის გზა და pathlib",
        "paragraphs": [
          "Path ობიექტი წარმოადგენს ფაილის/საქაღალდის გზას და მუშაობს Windows-სა და macOS-ზე.",
          "ფაილის შეცვლისას დაიცავი მონაცემები: სტუდენტმა ივარჯიშოს ცალკე სატესტო საქაღალდეში."
        ],
        "code": "from pathlib import Path\np = Path(\"notes.txt\")\nprint(p.suffix)",
        "output": ".txt",
        "note": "Windows-ში და macOS-ში separator განსხვავდება; pathlib შენთვის მართავს გზის ბევრ დეტალს."
      },
      {
        "heading": "with open()",
        "paragraphs": [
          "with კონტექსტური მენეჯერია: ბლოკიდან გასვლისას ფაილი იკეტება, შეცდომის შემთხვევაშიც.",
          "ტექსტისთვის გამოიყენე encoding=\"utf-8\", განსაკუთრებით ქართული სიმბოლოებისთვის."
        ],
        "code": "from io import StringIO\nwith StringIO(\"hello\") as file:\n    print(file.read())",
        "output": "hello",
        "note": "მაგალითში StringIO გამოყენებულია, რომ რეალური ფაილი არ შეიქმნას."
      },
      {
        "heading": "წაკითხვა, ჩაწერა, append",
        "paragraphs": [
          "write_text ცვლის ფაილის შიგთავსს; read_text აბრუნებს სტრიქონს. open(..., \"a\") ტექსტს ბოლოში ამატებს.",
          "მნიშვნელოვანია FileNotFoundError-ის დამუშავება."
        ],
        "code": "from pathlib import PurePath\np = PurePath(\"data\", \"report.csv\")\nprint(p.name)",
        "output": "report.csv",
        "note": "ფაილების შექმნის დავალებები გაუშვი ადგილობრივ IDE-ში და არა სასწავლო სტატიკურ მაგალითში."
      }
    ],
    "terms": [
      [
        "Path",
        "ფაილის/საქაღალდის გზა"
      ],
      [
        "Context manager",
        "რესურსის ავტომატური მართვა"
      ],
      [
        "UTF-8",
        "ტექსტის კოდირება"
      ]
    ],
    "questions": [
      {
        "tag": "with",
        "q": "რატომ გვჭირდება with open()?",
        "code": null,
        "options": [
          "ფაილის უსაფრთხოდ დახურვისთვის",
          "რიცხვების გამრავლებისთვის",
          "სიის დასალაგებლად"
        ],
        "answer": 0,
        "why": "with ბლოკიდან გასვლისას ფაილი იხურება."
      },
      {
        "tag": "encoding",
        "q": "რომელი კოდირება გამოგვადგება ქართული ტექსტისთვის?",
        "code": null,
        "options": [
          "utf-8",
          "ascii მხოლოდ",
          "latin-1 მხოლოდ"
        ],
        "answer": 0,
        "why": "UTF-8 იძლევა ქართული Unicode სიმბოლოების შენახვის საშუალებას."
      },
      {
        "tag": "Path",
        "q": "რა არის Path(\"a.txt\").suffix?",
        "code": "from pathlib import Path\nprint(Path(\"a.txt\").suffix)",
        "options": [
          ".txt",
          "a",
          "."
        ],
        "answer": 0,
        "why": "suffix აბრუნებს გაფართოებას."
      },
      {
        "tag": "write",
        "q": "რას აკეთებს Path.write_text()?",
        "code": null,
        "options": [
          "წერს ტექსტს და ანაცვლებს შიგთავსს",
          "მხოლოდ კითხულობს",
          "მხოლოდ ამატებს ბოლოში"
        ],
        "answer": 0,
        "why": "write_text ფაილის შიგთავსს გადაწერს."
      }
    ],
    "practice": {
      "title": "შექმენი notes.txt",
      "prompt": "PyCharm/VS Code პროექტში შექმენი notes.txt და ჩაწერე ორი ხაზი. შემდეგ წაიკითხე და დაბეჭდე. გაუშვი ცარიელ სატესტო საქაღალდეში.",
      "starter": "",
      "solution": "from pathlib import Path\np = Path(\"notes.txt\")\np.write_text(\"Python\\nPractice\\n\", encoding=\"utf-8\")\nprint(p.read_text(encoding=\"utf-8\"), end=\"\")",
      "type": "code",
      "expectedOutput": "Python\nPractice"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "json-csv",
    "title": "JSON და CSV",
    "subtitle": "სტრუქტურირებული მონაცემები და უსაფრთხო კოდირება",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "files-pathlib"
    ],
    "objectives": [
      "JSON-ის იდეა",
      "JSON ტექსტი და შეცდომა",
      "CSV მოდული"
    ],
    "sections": [
      {
        "heading": "JSON-ის იდეა",
        "paragraphs": [
          "JSON ტექსტური ფორმატია მონაცემთა გადასაცემად; Python-ის dict-ის მსგავსია, მაგრამ ერთი და იგივე არ არის.",
          "json.dumps გარდაქმნის Python ობიექტს JSON ტექსტად, json.loads — პირიქით."
        ],
        "code": "import json\ndata = {\"name\": \"Ana\", \"active\": True}\ntext = json.dumps(data)\nprint(json.loads(text)[\"active\"])",
        "output": "True",
        "note": "JSON-ში true/false პატარა ასოებითაა; Python-ში True/False."
      },
      {
        "heading": "JSON ტექსტი და შეცდომა",
        "paragraphs": [
          "json.loads არასწორ JSON ტექსტზე JSONDecodeError-ს გამოიწვევს.",
          "გარე მონაცემებისას შეამოწმე სტრუქტურა და ტიპები."
        ],
        "code": "import json\ntext = '{\"count\": 3}'\nprint(json.loads(text)[\"count\"])",
        "output": "3",
        "note": "არ გამოიყენო eval() გარე JSON-ის წასაკითხად."
      },
      {
        "heading": "CSV მოდული",
        "paragraphs": [
          "CSV სტრიქონებით ცხრილურ მონაცემებს წარმოადგენს; Python csv მოდული სწორად მუშაობს მძიმესთან და ბრჭყალებთან.",
          "ფაილის გახსნისას newline=\"\" ხშირად საჭიროა csv.writer-თან."
        ],
        "code": "import csv\nfrom io import StringIO\ns = StringIO()\ncsv.writer(s).writerow([\"name\", \"age\"])\nprint(s.getvalue().strip())",
        "output": "name,age",
        "note": "CSV-ის პარსინგისთვის უბრალო split(\",\") ყოველთვის უსაფრთხო არ არის."
      }
    ],
    "terms": [
      [
        "Serialize",
        "მონაცემის ტექსტურ ფორმატში კოდირება"
      ],
      [
        "Deserialize",
        "ტექსტიდან მონაცემის აღდგენა"
      ],
      [
        "CSV",
        "მძიმით გამოყოფილი მნიშვნელობები"
      ]
    ],
    "questions": [
      {
        "tag": "JSON",
        "q": "რომელი გარდაქმნის dict-ს JSON ტექსტად?",
        "code": null,
        "options": [
          "json.dumps",
          "json.loads",
          "json.read"
        ],
        "answer": 0,
        "why": "dumps კოდირებას ასრულებს."
      },
      {
        "tag": "JSON",
        "q": "რომელი კითხულობს JSON ტექსტს Python ობიექტად?",
        "code": null,
        "options": [
          "json.loads",
          "json.dumps",
          "eval"
        ],
        "answer": 0,
        "why": "loads დეკოდირებას ასრულებს."
      },
      {
        "tag": "CSV",
        "q": "რისთვის გამოიყენება csv.reader?",
        "code": null,
        "options": [
          "CSV მონაცემების წასაკითხად",
          "Python-ის ინსტალაციისთვის",
          "HTTP სერვერისთვის"
        ],
        "answer": 0,
        "why": "csv.reader სწორად კითხულობს CSV ფორმატს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "import json\nprint(json.loads(\"4\"))",
        "options": [
          "4",
          "\"4\"",
          "None"
        ],
        "answer": 0,
        "why": "json.loads-მა JSON რიცხვი Python int-ად გარდაქმნა."
      }
    ],
    "practice": {
      "title": "JSON მონაცემი",
      "prompt": "შექმენი dict მომხმარებლის სახელითა და როლით, გადააქციე JSON ტექსტად და ისევ dict-ად წაიკითხე. დაბეჭდე role.",
      "starter": "",
      "solution": "import json\nuser = {\"name\": \"Nino\", \"role\": \"student\"}\nencoded = json.dumps(user)\ndecoded = json.loads(encoded)\nprint(decoded[\"role\"])",
      "type": "code",
      "expectedOutput": "student"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "advanced-functions",
    "title": "Advanced Functions",
    "subtitle": "*args, **kwargs, lambda და higher-order functions",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "return-and-guards"
    ],
    "objectives": [
      "*args და **kwargs",
      "Lambda და sort key",
      "ფუნქცია როგორც მნიშვნელობა"
    ],
    "sections": [
      {
        "heading": "*args და **kwargs",
        "paragraphs": [
          "*args აგროვებს პოზიციურ არგუმენტებს tuple-ში, **kwargs კი სახელდებულ არგუმენტებს dict-ში.",
          "ორივეს გამოყენება საჭიროა მხოლოდ მაშინ, როცა ფუნქციის ინტერფეისი ამას მოითხოვს."
        ],
        "code": "def add_all(*numbers):\n    return sum(numbers)\nprint(add_all(1, 2, 3))",
        "output": "6",
        "note": "args და kwargs სახელები კონვენციაა; მნიშვნელობა ვარსკვლავებს აქვს."
      },
      {
        "heading": "Lambda და sort key",
        "paragraphs": [
          "lambda მცირე ანონიმური ფუნქციაა, ხშირად key პარამეტრად გამოიყენება.",
          "დიდი ლოგიკისთვის დასახელებული def ფუნქცია გასაგებია."
        ],
        "code": "words = [\"bbb\", \"a\", \"cc\"]\nprint(sorted(words, key=lambda w: len(w)))",
        "output": "['a', 'cc', 'bbb']",
        "note": "lambda მხოლოდ ერთ გამოხატულებას შეიცავს."
      },
      {
        "heading": "ფუნქცია როგორც მნიშვნელობა",
        "paragraphs": [
          "Python-ში ფუნქცია შეიძლება ცვლადში შევინახოთ ან სხვა ფუნქციას გადავცეთ.",
          "სწორედ ეს იდეა გვეხმარება callback-ებისა და decorator-ების გაგებაში."
        ],
        "code": "def double(x):\n    return x * 2\nfunc = double\nprint(func(5))",
        "output": "10",
        "note": "func და double იმავე ფუნქციის ობიექტზე მიუთითებს."
      }
    ],
    "terms": [
      [
        "*args",
        "პოზიციური არგუმენტების შეკრება"
      ],
      [
        "**kwargs",
        "სახელდებული არგუმენტების შეკრება"
      ],
      [
        "Lambda",
        "მცირე ანონიმური ფუნქცია"
      ]
    ],
    "questions": [
      {
        "tag": "args",
        "q": "რა ტიპია *args ფუნქციის შიგნით?",
        "code": null,
        "options": [
          "tuple",
          "dict",
          "str"
        ],
        "answer": 0,
        "why": "პოზიციური არგუმენტები tuple-ად იკრიბება."
      },
      {
        "tag": "kwargs",
        "q": "რა ტიპია **kwargs ფუნქციის შიგნით?",
        "code": null,
        "options": [
          "dict",
          "list",
          "int"
        ],
        "answer": 0,
        "why": "სახელდებული არგუმენტები dict-ად იკრიბება."
      },
      {
        "tag": "lambda",
        "q": "რა შედეგი ექნება (lambda x: x * 2)(3) გამოძახებას?",
        "code": null,
        "options": [
          "6",
          "3",
          "None"
        ],
        "answer": 0,
        "why": "გამოხატულება აორმაგებს 3-ს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "def f(*xs):\n    return sum(xs)\nprint(f(1,2))",
        "options": [
          "3",
          "2",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "sum აჯამებს გადაცემულ არგუმენტებს."
      }
    ],
    "practice": {
      "title": "სხვადასხვა ქულის ჯამი",
      "prompt": "დაწერე total_scores(*scores), რომელიც ნებისმიერი რაოდენობის რიცხვს შეაჯამებს. დაბეჭდე შედეგი 10, 20, 5-ისთვის.",
      "starter": "",
      "solution": "def total_scores(*scores):\n    return sum(scores)\nprint(total_scores(10, 20, 5))",
      "type": "code",
      "expectedOutput": "35"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "iterators-generators",
    "title": "Iterators და Generators",
    "subtitle": "iter(), next(), yield და ზარმაცი შეფასება",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "loops"
    ],
    "objectives": [
      "Iterator-ის პროტოკოლი",
      "Generator და yield",
      "Generator expression"
    ],
    "sections": [
      {
        "heading": "Iterator-ის პროტოკოლი",
        "paragraphs": [
          "Iterator აბრუნებს ელემენტებს თითო-თითოდ; iter() აბრუნებს iterator-ს, next() იღებს შემდეგ ელემენტს.",
          "როცა ელემენტები იწურება, next() StopIteration-ს გამოიწვევს."
        ],
        "code": "values = iter([10, 20])\nprint(next(values))\nprint(next(values))",
        "output": "10\n20",
        "note": "for ციკლი ამ მექანიზმს ავტომატურად იყენებს."
      },
      {
        "heading": "Generator და yield",
        "paragraphs": [
          "yield ფუნქციას generator-ად აქცევს. ყოველ next()-ზე შესრულება გრძელდება ბოლო yield-ის შემდეგ.",
          "დიდი მონაცემებისთვის generator მეხსიერებას ზოგავს, რადგან ყველა ელემენტს წინასწარ არ ქმნის."
        ],
        "code": "def count_up():\n    yield 1\n    yield 2\nprint(list(count_up()))",
        "output": "[1, 2]",
        "note": "Generator ერთჯერად გავლად მიმდევრობად მიიჩნიე."
      },
      {
        "heading": "Generator expression",
        "paragraphs": [
          "Generator expression ჰგავს comprehension-ს, მაგრამ კვადრატულ ფრჩხილებს არ იყენებს.",
          "sum შეიძლება პირდაპირ generator expression-ზე იმუშაოს."
        ],
        "code": "numbers = (n*n for n in range(1, 4))\nprint(sum(numbers))",
        "output": "14",
        "note": "გენერატორში ელემენტები საჭიროებისას გამოითვლება."
      }
    ],
    "terms": [
      [
        "Iterator",
        "ელემენტების თანმიმდევრული მიმწოდებელი"
      ],
      [
        "yield",
        "გენერატორის მნიშვნელობის დაბრუნება/შეჩერება"
      ],
      [
        "Lazy evaluation",
        "საჭიროებისას გამოთვლა"
      ]
    ],
    "questions": [
      {
        "tag": "Iterator",
        "q": "რას აკეთებს next(iterator)?",
        "code": null,
        "options": [
          "იღებს მომდევნო ელემენტს",
          "შლის სიას",
          "ქმნის ფაილს"
        ],
        "answer": 0,
        "why": "next ითხოვს შემდეგ მნიშვნელობას."
      },
      {
        "tag": "Generator",
        "q": "რა keyword ქმნის generator ფუნქციას?",
        "code": null,
        "options": [
          "yield",
          "print",
          "break"
        ],
        "answer": 0,
        "why": "yield გენერატორის მნიშვნელობას აბრუნებს."
      },
      {
        "tag": "შესრულება",
        "q": "გენერატორი ყველა ელემენტს ყოველთვის წინასწარ ქმნის?",
        "code": null,
        "options": [
          "არა",
          "კი",
          "მხოლოდ int-ზე"
        ],
        "answer": 0,
        "why": "გენერატორი lazy evaluation-ს იყენებს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "def f():\n    yield 1\n    yield 2\nprint(next(f()))",
        "options": [
          "1",
          "2",
          "[1,2]"
        ],
        "answer": 0,
        "why": "პირველი next პირველ yield-ს იღებს."
      }
    ],
    "practice": {
      "title": "გამრავლებული რიცხვები",
      "prompt": "დაწერე generator doubles(items), რომელიც თითოეულ რიცხვს გააორმაგებს yield-ით. შეამოწმე [2,3,4].",
      "starter": "",
      "solution": "def doubles(items):\n    for value in items:\n        yield value * 2\nprint(list(doubles([2, 3, 4])))",
      "type": "code",
      "expectedOutput": "[4, 6, 8]"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "decorators",
    "title": "Decorators და Closures",
    "subtitle": "ფუნქციის შემოფუთვა და შინაგანი მდგომარეობა",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "advanced-functions"
    ],
    "objectives": [
      "Closure",
      "Decorator-ის იდეა",
      "wraps და სიფრთხილე"
    ],
    "sections": [
      {
        "heading": "Closure",
        "paragraphs": [
          "შიდა ფუნქცია შეიძლება მოიხმარდეს გარე ფუნქციის ცვლადს მაშინაც, როცა გარე ფუნქცია დასრულებულია.",
          "ასეთი კონსტრუქცია ეწოდება closure და გამოსადეგია მოქნილი ფუნქციების შესაქმნელად."
        ],
        "code": "def make_multiplier(factor):\n    def multiply(x):\n        return x * factor\n    return multiply\ntriple = make_multiplier(3)\nprint(triple(4))",
        "output": "12",
        "note": "factor ინახება closure-ში."
      },
      {
        "heading": "Decorator-ის იდეა",
        "paragraphs": [
          "Decorator იღებს ფუნქციას და აბრუნებს ახალ ფუნქციას ან wrapper-ს.",
          "@decorator არის f = decorator(f) ჩანაწერის სინტაქსური ფორმა."
        ],
        "code": "def excited(func):\n    def wrapper():\n        return func() + \"!\"\n    return wrapper\n\n@excited\ndef greet():\n    return \"Hi\"\nprint(greet())",
        "output": "Hi!",
        "note": "ფუნქციის მეტამონაცემებისთვის გამოიყენე functools.wraps."
      },
      {
        "heading": "wraps და სიფრთხილე",
        "paragraphs": [
          "functools.wraps ეხმარება ფუნქციას შეინარჩუნოს __name__ და სხვა მეტამონაცემები.",
          "არ დაფარო შეცდომები decorator-ში მხოლოდ იმიტომ, რომ პროგრამა არ გაჩერდეს."
        ],
        "code": "from functools import wraps\ndef deco(func):\n    @wraps(func)\n    def wrapper():\n        return func()\n    return wrapper\n@deco\ndef hello():\n    return \"hello\"\nprint(hello.__name__)",
        "output": "hello",
        "note": "@wraps(func) გამოიყენე wrapper-ის აღწერაზე."
      }
    ],
    "terms": [
      [
        "Decorator",
        "ფუნქციის შემფუთავი"
      ],
      [
        "Closure",
        "გარეთა მნიშვნელობის დამმახსოვრებელი შიდა ფუნქცია"
      ],
      [
        "Wrapper",
        "შემფუთავი ფუნქცია"
      ]
    ],
    "questions": [
      {
        "tag": "Decorator",
        "q": "რას იღებს decorator ჩვეულებრივ?",
        "code": null,
        "options": [
          "ფუნქციას",
          "მხოლოდ რიცხვს",
          "ფაილს"
        ],
        "answer": 0,
        "why": "Decorator ფუნქციას იღებს და ახალ callable-ს აბრუნებს."
      },
      {
        "tag": "Closure",
        "q": "რა შეუძლია closure-ს?",
        "code": null,
        "options": [
          "შეინარჩუნოს წვდომა გარე ფუნქციის თავისუფალ ცვლადზე",
          "წაშალოს Python",
          "გააქროს import"
        ],
        "answer": 0,
        "why": "Closure ინახავს დაკავშირებულ გარემოს."
      },
      {
        "tag": "სინტაქსი",
        "q": "რას ნიშნავს @deco def f()?",
        "code": null,
        "options": [
          "f = deco(f)",
          "deco = f",
          "f = None"
        ],
        "answer": 0,
        "why": "@ დეკორატორის მოკლე ფორმაა."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "def deco(f):\n    def w():\n        return f()+\"!\"\n    return w\n@deco\ndef hi():\n    return \"HI\"\nprint(hi())",
        "options": [
          "HI",
          "HI!",
          "hi"
        ],
        "answer": 1,
        "why": "Wrapper აბრუნებს ფუნქციის შედეგს და დამატებულ ნიშანს."
      }
    ],
    "practice": {
      "title": "მისალმების გაფორმება",
      "prompt": "დაწერე decorator add_prefix, რომელიც ჩვეულებრივი greet() ფუნქციის შედეგს უმატებს \"Hello: \" პრეფიქსს.",
      "starter": "",
      "solution": "def add_prefix(func):\n    def wrapper():\n        return \"Hello: \" + func()\n    return wrapper\n@add_prefix\ndef greet():\n    return \"Nino\"\nprint(greet())",
      "type": "code",
      "expectedOutput": "Hello: Nino"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "exceptions-context",
    "title": "Exceptions და Context Managers",
    "subtitle": "try/except/else/finally, raise და with",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "errors-and-debugging"
    ],
    "objectives": [
      "შეცდომების კონკრეტული დამუშავება",
      "else და finally",
      "raise და საკუთარი შემოწმება"
    ],
    "sections": [
      {
        "heading": "შეცდომების კონკრეტული დამუშავება",
        "paragraphs": [
          "except ValueError ამუშავებს ValueError-ს, და არა ნებისმიერ შეცდომას.",
          "შეცდომის დამალვის ნაცვლად აუხსენი მომხმარებელს სწორი ინფორმაცია."
        ],
        "code": "try:\n    print(int(\"12\"))\nexcept ValueError:\n    print(\"არასწორი რიცხვი\")",
        "output": "12",
        "note": "სასურველია კონკრეტული გამონაკლისის დაჭერა."
      },
      {
        "heading": "else და finally",
        "paragraphs": [
          "try/except-ის else შესრულდება მხოლოდ მაშინ, როცა try ბლოკმა გამონაკლისის გარეშე დაასრულა მუშაობა. finally ჩვეულებრივ სრულდება ორივე შემთხვევაში.",
          "რესურსების მართვისთვის ხშირად with უფრო მოსახერხებელია."
        ],
        "code": "try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print(\"შეცდომა\")\nelse:\n    print(result)\nfinally:\n    print(\"დასრულდა\")",
        "output": "5.0\nდასრულდა",
        "note": "finally არ ნიშნავს, რომ შეცდომა ავტომატურად გამოსწორდა."
      },
      {
        "heading": "raise და საკუთარი შემოწმება",
        "paragraphs": [
          "raise ValueError საშუალებას გაძლევს არასწორი არგუმენტი სწორი შეცდომით უარყო.",
          "ფუნქციას სასურველია მკაფიო კონტრაქტი ჰქონდეს."
        ],
        "code": "def positive(n):\n    if n <= 0:\n        raise ValueError(\"positive required\")\n    return n\nprint(positive(3))",
        "output": "3",
        "note": "raise სპეციალურად წარმოქმნის გამონაკლისს."
      }
    ],
    "terms": [
      [
        "Exception",
        "გამონაკლისი"
      ],
      [
        "raise",
        "შეცდომის წარმოქმნა"
      ],
      [
        "finally",
        "დასრულების ბლოკი"
      ]
    ],
    "questions": [
      {
        "tag": "except",
        "q": "რატომ ჯობს except ValueError ზოგად except-ს?",
        "code": null,
        "options": [
          "ზუსტად ამ ტიპის შეცდომას ამუშავებს",
          "ყველაფერს ბლოკავს",
          "მხოლოდ ფერს ცვლის"
        ],
        "answer": 0,
        "why": "კონკრეტული except არ მალავს სხვა პრობლემებს."
      },
      {
        "tag": "else",
        "q": "როდის სრულდება try-ის else?",
        "code": null,
        "options": [
          "თუ გამონაკლისი არ მოხდა",
          "ყოველთვის",
          "მხოლოდ finally-ში"
        ],
        "answer": 0,
        "why": "else წარმატებულ try-ს მოსდევს."
      },
      {
        "tag": "raise",
        "q": "რას აკეთებს raise?",
        "code": null,
        "options": [
          "წარმოქმნის გამონაკლისს",
          "ხურავს ფაილს",
          "ქმნის სიას"
        ],
        "answer": 0,
        "why": "raise გაკონტროლებინებს შეცდომის სიგნალიზაციას."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "try:\n    print(int(\"a\"))\nexcept ValueError:\n    print(\"bad\")",
        "options": [
          "bad",
          "5",
          "არც არაფერი"
        ],
        "answer": 0,
        "why": "int(\"a\") იწვევს ValueError-ს."
      }
    ],
    "practice": {
      "title": "უსაფრთხო გაყოფა",
      "prompt": "დაწერე safe_divide(a,b), რომელიც b=0-ზე აბრუნებს ტექსტს \"Division by zero\", სხვა შემთხვევაში სწორ შედეგს.",
      "starter": "",
      "solution": "def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return \"Division by zero\"\nprint(safe_divide(10, 2))\nprint(safe_divide(10, 0))",
      "type": "code",
      "expectedOutput": "5.0\nDivision by zero"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "type-hints-dataclasses",
    "title": "Type Hints და Dataclasses",
    "subtitle": "კოდის კონტრაქტები, dataclass და Optional",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "oop-classes"
    ],
    "objectives": [
      "Type hints",
      "Union და None",
      "@dataclass"
    ],
    "sections": [
      {
        "heading": "Type hints",
        "paragraphs": [
          "Type hint კოდის მკითხველსა და static type checker-ს ეხმარება; Python ნაგულისხმევად არ ამოწმებს ტიპს შესრულების დროს.",
          "შექმენი მკაფიო არგუმენტებისა და დაბრუნებული მნიშვნელობების ტიპის მინიშნებები."
        ],
        "code": "def double(value: int) -> int:\n    return value * 2\nprint(double(5))",
        "output": "10",
        "note": "Type hints დოკუმენტაციისა და ანალიზის ინსტრუმენტია, არა runtime validation."
      },
      {
        "heading": "Union და None",
        "paragraphs": [
          "str | None აღნიშნავს მნიშვნელობას, რომელიც შეიძლება იყოს str ან None.",
          "Python 3.10+-ში გამოიყენება ეს მარტივი ფორმა."
        ],
        "code": "def greeting(name: str | None) -> str:\n    return name if name is not None else \"Guest\"\nprint(greeting(None))",
        "output": "Guest",
        "note": "None-ის შემოწმებისთვის გამოიყენე is None."
      },
      {
        "heading": "@dataclass",
        "paragraphs": [
          "Dataclass ქმნის ხშირად საჭირო მეთოდებს, მაგალითად __init__ და __repr__.",
          "ცვალებადი default მნიშვნელობებისთვის გამოიყენე field(default_factory=...)."
        ],
        "code": "from dataclasses import dataclass\n@dataclass\nclass User:\n    name: str\n    age: int\nprint(User(\"Ana\", 20).name)",
        "output": "Ana",
        "note": "Dataclass განსაკუთრებით გამოგადგება მონაცემების გასაგებად შესანახად."
      }
    ],
    "terms": [
      [
        "Type hint",
        "ტიპის მინიშნება"
      ],
      [
        "Dataclass",
        "მონაცემზე ორიენტირებული კლასი"
      ],
      [
        "Optional",
        "შესაძლოა None მნიშვნელობა"
      ]
    ],
    "questions": [
      {
        "tag": "type hints",
        "q": "ტიპის მინიშნება ავტომატურად ამოწმებს არგუმენტს runtime-ზე?",
        "code": null,
        "options": [
          "არა",
          "კი, ყოველთვის",
          "მხოლოდ print-ში"
        ],
        "answer": 0,
        "why": "Python type hint-ს შესრულებისას ავტომატურად არ აღასრულებს."
      },
      {
        "tag": "None",
        "q": "რა ნიშნავს str | None?",
        "code": null,
        "options": [
          "სტრიქონი ან None",
          "მხოლოდ რიცხვი",
          "ყოველთვის ცარიელი სია"
        ],
        "answer": 0,
        "why": "Union ერთზე მეტ შესაძლო ტიპს გამოხატავს."
      },
      {
        "tag": "dataclass",
        "q": "რისთვის გამოიყენება @dataclass?",
        "code": null,
        "options": [
          "მონაცემზე ორიენტირებული კლასების boilerplate-ის შესამცირებლად",
          "მონაცემთა ბაზის შესაქმნელად",
          "CSS-ისთვის"
        ],
        "answer": 0,
        "why": "დეკორატორი გენერირებს ზოგიერთ მეთოდს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "from dataclasses import dataclass\n@dataclass\nclass User:\n    name: str\nprint(User(\"Ana\").name)",
        "options": [
          "Ana",
          "User",
          "None"
        ],
        "answer": 0,
        "why": "ატრიბუტი name ინახავს Ana-ს."
      }
    ],
    "practice": {
      "title": "Student dataclass",
      "prompt": "შექმენი Student dataclass სახელით, ქულით და passed() მეთოდით; 80 ქულისას დაბეჭდე True.",
      "starter": "",
      "solution": "from dataclasses import dataclass\n@dataclass\nclass Student:\n    name: str\n    score: int\n    def passed(self) -> bool:\n        return self.score >= 80\nprint(Student(\"Ana\", 80).passed())",
      "type": "code",
      "expectedOutput": "True"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "testing-unittest",
    "title": "ტესტირება — unittest და pytest",
    "subtitle": "assert, unit test და edge cases",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "functions"
    ],
    "objectives": [
      "ტესტის დანიშნულება",
      "unittest",
      "pytest და AAA"
    ],
    "sections": [
      {
        "heading": "ტესტის დანიშნულება",
        "paragraphs": [
          "ტესტი ამოწმებს, კოდი მოსალოდნელ შედეგს იძლევა თუ არა.",
          "შეამოწმე ჩვეულებრივი, საზღვრული და არასწორი input-ის შემთხვევები."
        ],
        "code": "def add(a, b):\n    return a + b\nassert add(2, 3) == 5\nprint(\"OK\")",
        "output": "OK",
        "note": "assert გამოსადეგია ტესტებში; production ვალიდაციას ნუ ააგებ მასზე."
      },
      {
        "heading": "unittest",
        "paragraphs": [
          "unittest Python-ის სტანდარტული ბიბლიოთეკაა. TestCase მეთოდები იწყება test_-ით.",
          "test discovery შეუძლია ბევრ ფაილში ტესტების მოძებნა."
        ],
        "code": "import unittest\nclass TestMath(unittest.TestCase):\n    def test_add(self):\n        self.assertEqual(2+3, 5)\nprint(\"test defined\")",
        "output": "test defined",
        "note": "ამ მაგალითში მხოლოდ ტესტის კლასს ვქმნით; გასაშვებად გამოიყენე python -m unittest."
      },
      {
        "heading": "pytest და AAA",
        "paragraphs": [
          "pytest პოპულარული გარე ბიბლიოთეკაა, რომელსაც პროექტში ცალკე აყენებენ; აქ მხოლოდ მიდგომას ვხსნით.",
          "Arrange–Act–Assert: მოამზადე მონაცემი, შეასრულე მოქმედება და გადაამოწმე შედეგი."
        ],
        "code": "def is_even(n):\n    return n % 2 == 0\nprint(is_even(4))\nprint(is_even(3))",
        "output": "True\nFalse",
        "note": "test ფაილებში თითოეული შემთხვევა ცალკე აღწერე."
      }
    ],
    "terms": [
      [
        "Unit test",
        "ცალკე კომპონენტის ტესტი"
      ],
      [
        "Assertion",
        "მოლოდინის შემოწმება"
      ],
      [
        "Edge case",
        "საზღვრული/უჩვეულო შემთხვევა"
      ]
    ],
    "questions": [
      {
        "tag": "ტესტირება",
        "q": "რას გვიჩვენებს წარუმატებელი assert?",
        "code": null,
        "options": [
          "მოლოდინი არ შესრულდა",
          "კოდი ყოველთვის სწორია",
          "ფაილი დაიკარგა"
        ],
        "answer": 0,
        "why": "assert ამოწმებს პირობას."
      },
      {
        "tag": "unittest",
        "q": "შედის თუ არა unittest სტანდარტულ Python-ში?",
        "code": null,
        "options": [
          "კი",
          "არა, აუცილებლად pip-ით",
          "მხოლოდ Django-ში"
        ],
        "answer": 0,
        "why": "unittest სტანდარტული მოდულია."
      },
      {
        "tag": "pytest",
        "q": "pytest-ისთვის ჩვეულებრივ რა არის საჭირო?",
        "code": null,
        "options": [
          "დაყენება პროექტის გარემოში",
          "მხოლოდ HTML",
          "ბრაუზერის გადატვირთვა"
        ],
        "answer": 0,
        "why": "pytest მესამე მხარის პაკეტია."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "assert 2 * 2 == 4\nprint(\"OK\")",
        "options": [
          "OK",
          "AssertionError",
          "False"
        ],
        "answer": 0,
        "why": "2*2==4 სწორია."
      }
    ],
    "practice": {
      "title": "ფუნქციის ტესტები",
      "prompt": "დაწერე square(n) და მასზე სამი assert: 2→4, 0→0, -3→9. ბოლოს დაბეჭდე OK.",
      "starter": "",
      "solution": "def square(n):\n    return n * n\nassert square(2) == 4\nassert square(0) == 0\nassert square(-3) == 9\nprint(\"OK\")",
      "type": "code",
      "expectedOutput": "OK"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "asyncio-basics",
    "title": "Async Python — async და await",
    "subtitle": "event loop და I/O-bound ამოცანები",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "functions"
    ],
    "objectives": [
      "სინქრონული და ასინქრონული",
      "await და sleep",
      "გაერთიანებული ამოცანები"
    ],
    "sections": [
      {
        "heading": "სინქრონული და ასინქრონული",
        "paragraphs": [
          "async კოდი სასარგებლოა I/O-მოლოდინისას, მაგალითად ქსელური მოთხოვნების დროს.",
          "ეს არ ნიშნავს, რომ ნებისმიერი CPU-ზე მძიმე ალგორითმი ავტომატურად დაჩქარდება."
        ],
        "code": "import asyncio\nasync def greeting():\n    return \"Hello\"\nprint(asyncio.run(greeting()))",
        "output": "Hello",
        "note": "async ფუნქციის გამოძახება პირდაპირ coroutine-ს აბრუნებს."
      },
      {
        "heading": "await და sleep",
        "paragraphs": [
          "await დროებით აჩერებს coroutine-ს და event loop-ს სხვა ამოცანის გაგრძელების საშუალებას აძლევს.",
          "asyncio.sleep განსხვავდება time.sleep-ისგან: event loop-ს არ ბლოკავს."
        ],
        "code": "import asyncio\nasync def main():\n    await asyncio.sleep(0)\n    print(\"ready\")\nasyncio.run(main())",
        "output": "ready",
        "note": "გაშვება ჩვეულებრივ სკრიპტში asyncio.run-ით შეიძლება."
      },
      {
        "heading": "გაერთიანებული ამოცანები",
        "paragraphs": [
          "asyncio.gather შეიძლება რამდენიმე coroutine-ს შედეგებს ერთად ელოდოს.",
          "ეს არ ცვლის შეცდომების დამუშავებისა და timeout-ების საჭიროებას."
        ],
        "code": "import asyncio\nasync def double(n):\n    await asyncio.sleep(0)\n    return n * 2\nasync def main():\n    print(await asyncio.gather(double(2), double(3)))\nasyncio.run(main())",
        "output": "[4, 6]",
        "note": "შედეგების რიგი gather-ში გადაცემული მიმდევრობის შესაბამისია."
      }
    ],
    "terms": [
      [
        "Coroutine",
        "ასინქრონული ფუნქციის შესრულების ობიექტი"
      ],
      [
        "Event loop",
        "ასინქრონული დავალებების მმართველი"
      ],
      [
        "await",
        "coroutine-ის შედეგის დალოდება"
      ]
    ],
    "questions": [
      {
        "tag": "async",
        "q": "რას აბრუნებს async ფუნქციის უშუალო გამოძახება?",
        "code": null,
        "options": [
          "coroutine ობიექტს",
          "ყოველთვის int-ს",
          "CSS-ს"
        ],
        "answer": 0,
        "why": "საჭიროა coroutine-ის await ან შესაბამის event loop-ში გაშვება."
      },
      {
        "tag": "await",
        "q": "რისთვისაა await?",
        "code": null,
        "options": [
          "awaitable ობიექტის შედეგის მისაღებად, საჭიროებისას მიმდინარე coroutine-ის შეჩერებით",
          "ფაილის წასაშლელად",
          "ცვლადის შესაქმნელად"
        ],
        "answer": 0,
        "why": "await აჩერებს მიმდინარე coroutine-ს შესაბამისი awaitable-ის დასრულებამდე."
      },
      {
        "tag": "asyncio",
        "q": "რას აკეთებს asyncio.run(main()) ჩვეულებრივ სკრიპტში?",
        "code": null,
        "options": [
          "მართავს event loop-ს და ასრულებს coroutine-ს",
          "იღებს input-ს",
          "მხოლოდ print-ს"
        ],
        "answer": 0,
        "why": "asyncio.run არის ზედა დონის entry point."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "import asyncio\nasync def f():\n    return 4\nprint(asyncio.run(f()))",
        "options": [
          "4",
          "2",
          "coroutine"
        ],
        "answer": 0,
        "why": "asyncio.run აბრუნებს coroutine-ის შედეგს."
      }
    ],
    "practice": {
      "title": "ორ coroutine-ს დაველოდოთ",
      "prompt": "დაწერე async ფუნქცია get_value(n), რომელიც await asyncio.sleep(0)-ის შემდეგ აბრუნებს n+1-ს. gather-ით გამოიტანე [2,3].",
      "starter": "",
      "solution": "import asyncio\nasync def get_value(n):\n    await asyncio.sleep(0)\n    return n + 1\nasync def main():\n    print(await asyncio.gather(get_value(1), get_value(2)))\nasyncio.run(main())",
      "type": "code",
      "expectedOutput": "[2, 3]"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "stdlib-tools",
    "title": "სტანდარტული ბიბლიოთეკა — datetime, collections, itertools",
    "subtitle": "ყოველდღიური Python ხელსაწყოები",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "dictionaries"
    ],
    "objectives": [
      "datetime და თარიღები",
      "Counter",
      "itertools და პროდუქტიული იტერაცია"
    ],
    "sections": [
      {
        "heading": "datetime და თარიღები",
        "paragraphs": [
          "datetime თარიღსა და დროს წარმოადგენს. timezone-aware დრო უფრო უსაფრთხოა დროის ზონებთან მუშაობისას.",
          "დროითი მონაცემები შენახვისას ISO ფორმატში მოსახერხებელია."
        ],
        "code": "from datetime import date\nd = date(2026, 1, 2)\nprint(d.isoformat())",
        "output": "2026-01-02",
        "note": "არ გამოიტანო დღევანდელი თარიღი ფიქსირებული ტესტის მოსალოდნელ შედეგთან შესადარებლად."
      },
      {
        "heading": "Counter",
        "paragraphs": [
          "collections.Counter ითვლის, რამდენჯერ გვხვდება მნიშვნელობა.",
          "დიდი მონაცემების ხელით დათვლის ალგორითმის ცოდნაც მნიშვნელოვანია, მაგრამ ამ ხელსაწყოს რეალური გამოყენება გავრცელებულია."
        ],
        "code": "from collections import Counter\nc = Counter([\"a\", \"b\", \"a\"])\nprint(c[\"a\"])",
        "output": "2",
        "note": "Counter dictionary-ის მსგავსად მუშაობს."
      },
      {
        "heading": "itertools და პროდუქტიული იტერაცია",
        "paragraphs": [
          "itertools სხვადასხვა კომბინატორსა და iterator-ს გვთავაზობს.",
          "itertools.chain აერთიანებს iterable-ებს ახალი დიდი სიის შექმნის გარეშეც."
        ],
        "code": "from itertools import chain\nprint(list(chain([1, 2], [3])))",
        "output": "[1, 2, 3]",
        "note": "იტერაციების კოდის ხშირად უფრო მკაფიოდ აღწერა შესაძლებელია itertools-ით."
      }
    ],
    "terms": [
      [
        "Standard library",
        "სტანდარტული ბიბლიოთეკა"
      ],
      [
        "Counter",
        "ელემენტების სიხშირეების მთვლელი"
      ],
      [
        "itertools",
        "იტერატორების სასარგებლო ხელსაწყოები"
      ]
    ],
    "questions": [
      {
        "tag": "datetime",
        "q": "რისთვისაა datetime?",
        "code": null,
        "options": [
          "თარიღისა და დროის მართვისთვის",
          "HTML-ის შექმნისთვის",
          "ფაილის შეკუმშვისთვის"
        ],
        "answer": 0,
        "why": "datetime თარიღ/დრო ტიპებს გვთავაზობს."
      },
      {
        "tag": "Counter",
        "q": "რას ითვლის Counter?",
        "code": null,
        "options": [
          "ელემენტების სიხშირეს",
          "ფაილის ზომას",
          "სერვერის პორტს"
        ],
        "answer": 0,
        "why": "Counter მონაცემთა სიხშირეს ითვლის."
      },
      {
        "tag": "itertools",
        "q": "რას აკეთებს chain?",
        "code": null,
        "options": [
          "აერთიანებს iterable-ებს მიმდევრობით",
          "აკოპირებს ოპერაციულ სისტემას",
          "ასრულებს HTTP მოთხოვნას"
        ],
        "answer": 0,
        "why": "chain iterable-ების ელემენტებს ერთ მიმდევრობად ამუშავებს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "from collections import Counter\nprint(Counter(\"aba\")[\"a\"])",
        "options": [
          "2",
          "1",
          "3"
        ],
        "answer": 0,
        "why": "a ორჯერ გვხვდება."
      }
    ],
    "practice": {
      "title": "სიტყვების სიხშირე",
      "prompt": "collections.Counter-ით დაითვალე რამდენჯერ გვხვდება \"python\" სიაში [\"python\", \"web\", \"python\"].",
      "starter": "",
      "solution": "from collections import Counter\nwords = [\"python\", \"web\", \"python\"]\ncounts = Counter(words)\nprint(counts[\"python\"])",
      "type": "code",
      "expectedOutput": "2"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "regex-and-logging",
    "title": "Regular Expressions და Logging",
    "subtitle": "re.fullmatch, pattern-ები და სტრუქტურირებული ლოგები",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "strings"
    ],
    "objectives": [
      "Regex-ის საფუძველი",
      "ძიება search-ით",
      "logging"
    ],
    "sections": [
      {
        "heading": "Regex-ის საფუძველი",
        "paragraphs": [
          "Regular expression ტექსტის შაბლონის აღწერაა. რთული pattern ხშირად ძნელი გასაგებია, ამიტომ პატარა ნაწილებად ააგე და ტესტებით შეამოწმე.",
          "re.fullmatch მოითხოვს მთელი ტექსტის შესაბამისობას."
        ],
        "code": "import re\nprint(bool(re.fullmatch(r\"\\d+\", \"123\")))",
        "output": "True",
        "note": "r\"...\" raw string regex-ში backslash-ების დასაწერად მოსახერხებელია."
      },
      {
        "heading": "ძიება search-ით",
        "paragraphs": [
          "re.search ეძებს შესაბამის ნაწილს მთელ სტრიქონში და აბრუნებს Match-ს ან None-ს.",
          "არ გამოიყენო regex HTML-ის სრული პარსინგისთვის — შესაბამისი parser გამოიყენე."
        ],
        "code": "import re\nm = re.search(r\"\\d+\", \"order-42\")\nprint(m.group() if m else \"not found\")",
        "output": "42",
        "note": "შედეგის None-ზე შემოწმება აუცილებელია group()-ის გამოძახებამდე."
      },
      {
        "heading": "logging",
        "paragraphs": [
          "logging შეტყობინებებს დონეების მიხედვით აჯგუფებს: DEBUG, INFO, WARNING, ERROR.",
          "საიდუმლო გასაღებები, პაროლები და პირადი მონაცემები ლოგში არ უნდა ჩაწერო."
        ],
        "code": "import logging\nlogger = logging.getLogger(\"app\")\nprint(logger.name)",
        "output": "app",
        "note": "ლოგების გამოტანის კონფიგურაცია პროექტის გარემოზეა დამოკიდებული."
      }
    ],
    "terms": [
      [
        "Regex",
        "ტექსტის შაბლონი"
      ],
      [
        "Match",
        "შესაბამისობის ობიექტი"
      ],
      [
        "Logging",
        "პროგრამის მოვლენების ჩანაწერი"
      ]
    ],
    "questions": [
      {
        "tag": "regex",
        "q": "რას აკეთებს re.fullmatch?",
        "code": null,
        "options": [
          "მთლიან სტრიქონზე ამოწმებს შესაბამისობას",
          "მხოლოდ პირველ ასოზე",
          "ყოველთვის True-ს"
        ],
        "answer": 0,
        "why": "fullmatch მოითხოვს მთელი ტექსტის შესაბამისობას."
      },
      {
        "tag": "raw string",
        "q": "რატომაა regex-ში r\"...\" მოსახერხებელი?",
        "code": null,
        "options": [
          "backslash-ების წაკითხვისთვის",
          "რიცხვების გამრავლებისთვის",
          "ფაილის გახსნისთვის"
        ],
        "answer": 0,
        "why": "raw string რეგექსის escape-ების დაწერას ამარტივებს."
      },
      {
        "tag": "logging",
        "q": "რას არ უნდა ვწერდეთ ლოგებში?",
        "code": null,
        "options": [
          "პაროლებსა და საიდუმლო გასაღებებს",
          "შეცდომის ტიპს",
          "ამოცანის ID-ს"
        ],
        "answer": 0,
        "why": "სენსიტიური მონაცემები ლოგში არ უნდა მოხვდეს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "import re\nprint(bool(re.fullmatch(r\"\\d+\", \"abc\")))",
        "options": [
          "False",
          "True",
          "None"
        ],
        "answer": 0,
        "why": "abc არ შეესაბამება მხოლოდ ციფრებს."
      }
    ],
    "practice": {
      "title": "მხოლოდ ციფრების გადამოწმება",
      "prompt": "re.fullmatch-ით შეამოწმე, შედგება თუ არა code = \"12345\" მხოლოდ ციფრებისგან. დაბეჭდე True.",
      "starter": "",
      "solution": "import re\ncode = \"12345\"\nprint(bool(re.fullmatch(r\"\\d+\", code)))",
      "type": "code",
      "expectedOutput": "True"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "project-packaging",
    "title": "პროექტის სტრუქტურა, venv და პაკეტები",
    "subtitle": "მოდულური არქიტექტურა და დამოკიდებულებების მართვა",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "modules-and-venv"
    ],
    "objectives": [
      "პროექტის საქაღალდე",
      "venv და pip",
      "სუფთა import და if __name__"
    ],
    "sections": [
      {
        "heading": "პროექტის საქაღალდე",
        "paragraphs": [
          "გაანაწილე კოდი ცალკე მოდულებში: app.py, services.py, tests/.",
          "ფუნქცია ან კლასი ცალკე მოდულში მაშინ გადაიტანე, როცა ეს მართლაც აუმჯობესებს პასუხისმგებლობების გამიჯვნას."
        ],
        "code": "import pathlib\nprint(pathlib.Path(\"src/app.py\").suffix)",
        "output": ".py",
        "note": "დალაგებული ფაილები გუნდურ მუშაობას ამარტივებს."
      },
      {
        "heading": "venv და pip",
        "paragraphs": [
          "python -m venv .venv ქმნის იზოლირებულ გარემოს. აქტივაციის ბრძანება Windows-ზე და macOS-ზე განსხვავდება.",
          "პაკეტების დაყენება უმჯობესია სწორედ პროექტის გარემოში: python -m pip install package."
        ],
        "code": "import sys\nprint(sys.version_info.major)",
        "output": "3",
        "note": "გარემოს მოსამზადებელი ბრძანებები უნდა შეასრულო Terminal-ში; ეს მაგალითი მხოლოდ Python ვერსიას აჩვენებს."
      },
      {
        "heading": "სუფთა import და if __name__",
        "paragraphs": [
          "if __name__ == \"__main__\" იცავს მთავარი სკრიპტის შესრულებას, როცა მოდულს სხვაგან import-ით იყენებენ.",
          "არ ჩასვა პროექტში .venv, .env.local ან სხვა საიდუმლო ფაილები."
        ],
        "code": "def main():\n    print(\"started\")\nif __name__ == \"__main__\":\n    main()",
        "output": "started",
        "note": "მოდულის import-ისას main() ავტომატურად არ გაეშვება."
      }
    ],
    "terms": [
      [
        "Virtual environment",
        "იზოლირებული პაკეტების გარემო"
      ],
      [
        "Entry point",
        "პროგრამის საწყისი ადგილი"
      ],
      [
        "Dependency",
        "დამოკიდებულება"
      ]
    ],
    "questions": [
      {
        "tag": "venv",
        "q": "რას აკეთებს python -m venv .venv?",
        "code": null,
        "options": [
          "ქმნის იზოლირებულ გარემოს",
          "შლის სისტემის Python-ს",
          "ქმნის HTML-ს"
        ],
        "answer": 0,
        "why": "venv პროექტის იზოლირებულ გარემოს ქმნის."
      },
      {
        "tag": "git",
        "q": "რომელი არ უნდა აიტვირთოს GitHub-ზე?",
        "code": null,
        "options": [
          ".env.local",
          "README.md",
          "მარტივი source code"
        ],
        "answer": 0,
        "why": "საიდუმლო პარამეტრები და გასაღებები არ უნდა გასაჯაროვდეს."
      },
      {
        "tag": "main",
        "q": "როდის არის __name__ == \"__main__\"?",
        "code": null,
        "options": [
          "როცა ფაილი მთავარი სკრიპტია",
          "ყოველ import-ზე",
          "მხოლოდ class-ში"
        ],
        "answer": 0,
        "why": "ეს პირობა ამოქმედდება უშუალოდ გაშვებისას."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "def main():\n    print(\"ready\")\nif __name__ == \"__main__\":\n    main()",
        "options": [
          "ready",
          "None",
          "არაფერი"
        ],
        "answer": 0,
        "why": "უშუალო გაშვებისას main() სრულდება."
      }
    ],
    "practice": {
      "title": "ძირითადი entry point",
      "prompt": "დაწერე main() ფუნქცია, რომელიც ბეჭდავს \"404error ready\"; გამოიძახე მხოლოდ if __name__ == \"__main__\"-ის პირობაზე.",
      "starter": "",
      "solution": "def main():\n    print(\"404error ready\")\n\nif __name__ == \"__main__\":\n    main()",
      "type": "code",
      "expectedOutput": "404error ready"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "security-quality",
    "title": "Python კოდის ხარისხი და უსაფრთხოება",
    "subtitle": "Validation, secrets, dependency hygiene, style",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "testing-unittest"
    ],
    "objectives": [
      "მონაცემების ვალიდაცია",
      "Secrets და კონფიგურაცია",
      "Clean code"
    ],
    "sections": [
      {
        "heading": "მონაცემების ვალიდაცია",
        "paragraphs": [
          "გარე მონაცემები არასოდეს მიიჩნიო ავტომატურად სწორად. გადაამოწმე ტიპი, დიაპაზონი და დასაშვები მნიშვნელობები.",
          "მომხმარებლის შეყვანა და უსაფრთხოება მოითხოვს განმეორებით კონტროლს სერვერზეც."
        ],
        "code": "def set_age(age):\n    if not isinstance(age, int) or isinstance(age, bool) or age < 0:\n        raise ValueError(\"invalid age\")\n    return age\nprint(set_age(20))",
        "output": "20",
        "note": "bool არის int-ის ქვეტიპი; ამის გამო ვამოწმებთ ცალკე."
      },
      {
        "heading": "Secrets და კონფიგურაცია",
        "paragraphs": [
          "API keys და პაროლები არ განათავსო კოდის რეპოზიტორიაში.",
          "გამოიყენე გარემოს ცვლადები, უსაფრთხო secret management და მინიმალური პრივილეგიები."
        ],
        "code": "import os\nprint(os.getenv(\"NOT_SET_EXAMPLE\", \"unset\"))",
        "output": "unset",
        "note": "არ დაბეჭდო ნამდვილი secret გარემოს ცვლადიდან."
      },
      {
        "heading": "Clean code",
        "paragraphs": [
          "სახელები უნდა გამოხატავდეს მნიშვნელობას, ფუნქცია კი ერთ გასაგებ სამუშაოს ასრულებდეს.",
          "lint/format/test წინასწარ ჩართე და შეცდომებს გამოქვეყნებამდე გაუმკლავდი."
        ],
        "code": "def calculate_total(prices):\n    return sum(prices)\nprint(calculate_total([3, 4]))",
        "output": "7",
        "note": "კოდის ხარისხი ასევე მოიცავს კონტროლისა და შეფასების წაკითხვადობას."
      }
    ],
    "terms": [
      [
        "Validation",
        "შეყვანილი მონაცემის შემოწმება"
      ],
      [
        "Secret",
        "კონფიდენციალური გასაღები"
      ],
      [
        "Lint",
        "სტატიკური ხარისხის შემოწმება"
      ]
    ],
    "questions": [
      {
        "tag": "security",
        "q": "სად არ უნდა შევინახოთ API secret?",
        "code": null,
        "options": [
          "საჯარო რეპოზიტორიაში",
          "საიდუმლო მართვის სისტემაში",
          "სერვერის დაცულ გარემოში"
        ],
        "answer": 0,
        "why": "საჯარო რეპოზიტორიაში საიდუმლო არ უნდა გაიტანო."
      },
      {
        "tag": "validation",
        "q": "როდის უნდა შემოწმდეს გარე მონაცემი?",
        "code": null,
        "options": [
          "დამუშავებამდე",
          "მხოლოდ ბოლოს",
          "არასოდეს"
        ],
        "answer": 0,
        "why": "არავალიდურ მონაცემს პროგრამა არ უნდა ენდოს."
      },
      {
        "tag": "clean code",
        "q": "რატომ ჯობს გასაგები ფუნქციების სახელები?",
        "code": null,
        "options": [
          "წაკითხვადობისთვის",
          "კოდის დასამალად",
          "Python-ის გასაშვებად მხოლოდ ესაა აუცილებელი"
        ],
        "answer": 0,
        "why": "გასაგები სახელები ამცირებს გაურკვევლობას."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "n = 5\nprint(\"OK\" if n > 0 else \"BAD\")",
        "options": [
          "OK",
          "BAD",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "n=5 დადებითია."
      }
    ],
    "practice": {
      "title": "ვალიდაცია",
      "prompt": "დაწერე function validate_score(score), რომელიც 0..100 შუალედის int-ს აბრუნებს და არასწორ მნიშვნელობაზე ValueError-ს წარმოქმნის. შეამოწმე 80.",
      "starter": "",
      "solution": "def validate_score(score):\n    if type(score) is not int or not 0 <= score <= 100:\n        raise ValueError(\"invalid score\")\n    return score\nprint(validate_score(80))",
      "type": "code",
      "expectedOutput": "80"
    },
    "source": "https://docs.python.org/3/tutorial/"
  },
  {
    "slug": "capstone-python",
    "title": "საბოლოო პროექტი — Task Tracker",
    "subtitle": "ფუნქციების, სიების, ფაილებისა და ტესტების გაერთიანება",
    "duration": "70–110 წუთი, სავარჯიშოებთან ერთად",
    "prerequisites": [
      "security-quality"
    ],
    "objectives": [
      "პროექტის მოთხოვნები",
      "დავალებების მართვის ბირთვი",
      "შენახვა და ტესტირება"
    ],
    "sections": [
      {
        "heading": "პროექტის მოთხოვნები",
        "paragraphs": [
          "შექმენი CLI Task Tracker: დავალების დამატება, სიის ნახვა და დასრულებულად მონიშვნა.",
          "პროექტი დაიწყე მონაცემთა სტრუქტურისა და ფუნქციების კონტრაქტის განსაზღვრით; არ გადახვიდე პირდაპირ დიდი კოდის წერაზე."
        ],
        "code": "tasks = []\ntasks.append({\"title\": \"Learn Python\", \"done\": False})\nprint(tasks[0][\"title\"])",
        "output": "Learn Python",
        "note": "რეალურ პროექტში გამოიყენე ცალკე მოდულები და ტესტები."
      },
      {
        "heading": "დავალებების მართვის ბირთვი",
        "paragraphs": [
          "ფუნქციები add_task, complete_task და list_tasks ადვილად სატესტოა, თუ I/O-ს მინიმალურად შეიცავს.",
          "ინდექსის ვალიდაცია აუცილებელია; სიაზე დაყრდნობილი მაგალითი ჯერ მარტივად შეინარჩუნე."
        ],
        "code": "def add_task(tasks, title):\n    tasks.append({\"title\": title, \"done\": False})\nitems = []\nadd_task(items, \"Code\")\nprint(len(items))",
        "output": "1",
        "note": "შეცდომების დამუშავება ცალკე ეტაპზე დაამატე."
      },
      {
        "heading": "შენახვა და ტესტირება",
        "paragraphs": [
          "JSON ფაილში შეინახე მონაცემები, შემდეგ ისევ წაიკითხე.",
          "ტესტებით შეამოწმე ცარიელი სია, არასწორი ინდექსი, დუბლიკატები და ფაილის არქონა."
        ],
        "code": "tasks = [{\"title\": \"Study\", \"done\": True}]\nprint(sum(1 for task in tasks if task[\"done\"]))",
        "output": "1",
        "note": "საბოლოო პროექტი დამოუკიდებლად გჭირდება — მზა გადაწყვეტა მხოლოდ საბაზისო მაგალითია."
      }
    ],
    "terms": [
      [
        "Capstone",
        "შემაჯამებელი რეალური პროექტი"
      ],
      [
        "CLI",
        "კომანდური ხაზის ინტერფეისი"
      ],
      [
        "Acceptance criteria",
        "დავალების ჩაბარების პირობები"
      ]
    ],
    "questions": [
      {
        "tag": "პროექტი",
        "q": "რა უნდა განვსაზღვროთ პროექტის დასაწყისში?",
        "code": null,
        "options": [
          "მოთხოვნები და მონაცემთა მოდელი",
          "მხოლოდ ლოგოს ფერი",
          "მხოლოდ ფაილის სახელი"
        ],
        "answer": 0,
        "why": "მოთხოვნების განსაზღვრა ამცირებს გადაკეთებას."
      },
      {
        "tag": "ტესტირება",
        "q": "რომელი edge case არის მნიშვნელოვანი Task Tracker-ში?",
        "code": null,
        "options": [
          "ცარიელი სია",
          "მხოლოდ იდეალური მონაცემი",
          "არანაირი ტესტი"
        ],
        "answer": 0,
        "why": "ცარიელი სია ხშირი შემთხვევაა."
      },
      {
        "tag": "JSON",
        "q": "რისთვის გამოგვადგება JSON პროექტში?",
        "code": null,
        "options": [
          "ამოცანების შენახვისთვის",
          "მხოლოდ UI სტილისთვის",
          "Python-ის ინსტალაციისთვის"
        ],
        "answer": 0,
        "why": "JSON ტექსტურად ინახავს სტრუქტურირებულ მონაცემს."
      },
      {
        "tag": "კოდი",
        "q": "რა დაიბეჭდება?",
        "code": "tasks = []\ntasks.append({\"title\":\"A\"})\nprint(len(tasks))",
        "options": [
          "1",
          "0",
          "2"
        ],
        "answer": 0,
        "why": "ერთი დავალებაა სიაში."
      }
    ],
    "practice": {
      "title": "Task Tracker-ის ბირთვი",
      "prompt": "დაწერე add_task(tasks,title) და count_open(tasks). დაამატე ერთი დაუმთავრებელი და ერთი დასრულებული დავალება; დაბეჭდე 1.",
      "starter": "",
      "solution": "def add_task(tasks, title, done=False):\n    tasks.append({\"title\": title, \"done\": done})\n\ndef count_open(tasks):\n    return sum(1 for task in tasks if not task[\"done\"])\n\ntasks = []\nadd_task(tasks, \"Study\")\nadd_task(tasks, \"Practice\", True)\nprint(count_open(tasks))",
      "type": "code",
      "expectedOutput": "1"
    },
    "source": "https://docs.python.org/3/tutorial/"
  }
] as PythonLesson[];

export const pythonLessons:PythonLesson[] = [
  {
    "slug": "introduction",
    "title": "Python საფუძვლიდან — შენი პირველი პროგრამა და ცვლადები",
    "subtitle": "ერთი სრული საწყისი გაკვეთილი: Python, Windows/macOS, PyCharm ან VS Code, პირველი პროგრამა და ცვლადები",
    "duration": "70–100 წუთი (ინსტალაციის დრო ინდივიდუალურია)",
    "prerequisites": [],
    "objectives": [
      "გაიგებ, რა არის პროგრამირება და რისთვის გამოიყენება Python",
      "განასხვავებ Python-ის ინტერპრეტატორს, Terminal-სა და კოდის რედაქტორს",
      "Windows-ზე ან macOS-ზე დააყენებ Python-ს და აირჩევ PyCharm-ს ან Visual Studio Code-ს",
      "შექმნი hello.py ფაილს, გაუშვებ პირველ პროგრამას და შეამოწმებ მის შედეგს",
      "სწორად გამოიყენებ print()-ს, ტექსტს, რიცხვებსა და მარტივ ცვლადებს",
      "გაანალიზებ კოდის შედეგს და დაწერ საკუთარ პატარა პროგრამას"
    ],
    "sections": [
      {
        "heading": "რა არის პროგრამირება და Python?",
        "paragraphs": [
          "პროგრამირება არის კომპიუტერისთვის გასაგები ინსტრუქციების შექმნა. პროგრამა (program) ამ ინსტრუქციების ერთობლიობაა, ხოლო პროგრამირების ენა (programming language) — წესები, რომელთა მიხედვითაც ინსტრუქციებს ვწერთ.",
          "Python პროგრამირების ენაა. მას იყენებენ ავტომატიზაციისთვის, ვებ-სერვერებისთვის, მონაცემთა დამუშავებისთვის და ბევრი სხვა ამოცანისთვის. Python-ის შესასწავლად წინასწარი პროგრამირების ცოდნა არ გჭირდება.",
          "ამ გაკვეთილში ნაბიჯ-ნაბიჯ მივალთ პირველი პროგრამიდან ცვლადებამდე. პირველად ნაჩვენები ყოველი ახალი ბრძანება გამოყენებამდე აიხსნება."
        ],
        "code": null,
        "output": null,
        "note": "Python არის ენა; PyCharm და სხვა რედაქტორები კი პროგრამებია, რომლებშიც Python-ის კოდს ვწერთ."
      },
      {
        "heading": "რა განსხვავებაა Python-ს, Terminal-სა და რედაქტორს შორის?",
        "paragraphs": [
          "Python-ის ინტერპრეტატორი ასრულებს შენს პროგრამას. Terminal (Windows-ზე PowerShell ან Command Prompt, macOS-ზე Terminal) საშუალებას გაძლევს ტექსტური ბრძანებები გაუშვა. PyCharm Python-ზე ორიენტირებული IDE-ა, ხოლო Visual Studio Code (VS Code) მრავალენოვანი რედაქტორია. ორივეში შეგიძლია Python კოდის წერა და გაშვება, თუმცა ინტერპრეტატორის დაყენება ან სწორად არჩევა მაინც საჭიროა.",
          "PyCharm განსაკუთრებით მოსახერხებელია Python-ის შესასწავლად და Django-ზე მუშაობისთვის. VS Code გამოსადეგია Python-ისთვისაც, მაგრამ განსაკუთრებით პრაქტიკულია HTML/CSS, JavaScript, React და Next.js-ის პროექტებში. შემდეგ გზამკვლევში აირჩიე სისტემა და რედაქტორი; ორივეს დაყენება აუცილებელი არ არის.",
          "Windows-ზე ჩვეულებრივ გამოიყენება python ან py, macOS-ზე — python3. ეს ბრძანებები Terminal/PowerShell-ში იწერება და არა Python-ის რედაქტორში."
        ],
        "code": null,
        "output": null,
        "note": "რედაქტორი = ადგილი, სადაც წერ კოდს. ინტერპრეტატორი = პროგრამა, რომელიც მას ასრულებს. VS Code და Visual Studio სხვადასხვა პროდუქტებია; ამ კურსში ვიყენებთ VS Code-ს."
      },
      {
        "heading": "პირველი ბრძანება: print()",
        "paragraphs": [
          "print() არის Python-ის ჩაშენებული ფუნქცია, რომელიც მონაცემს ეკრანზე გამოტანს. ფრჩხილებში ვუთითებთ, რა უნდა გამოჩნდეს. ახლა მხოლოდ ამის ცოდნა გჭირდება — ფუნქციების შექმნას მოგვიანებით ვისწავლით.",
          "ტექსტს ვწერთ ბრჭყალებში: \"გამარჯობა!\". Python-ში ასეთი ტექსტი ეწოდება string (სტრიქონი). რიცხვი კი შეგვიძლია პირდაპირ ჩავწეროთ, მაგალითად 42. ჯერ არ გვჭირდება ტექსტისა და რიცხვების შეკრება ან გარდაქმნა.",
          "თუ ქვემოთ ორი print() წერია, შესრულების შედეგად თითოეულის პასუხი ახალ ხაზზე გამოჩნდება."
        ],
        "code": "print(\"გამარჯობა!\")\nprint(42)",
        "output": "გამარჯობა!\n42",
        "note": "print-ის ასოები პატარაა. print(\"ტექსტი\") და Print(\"ტექსტი\") Python-ში ერთი და იგივე არ არის."
      },
      {
        "heading": "პირველი პროგრამის გაშვება — Windows და macOS",
        "paragraphs": [
          "შექმენი hello.py ფაილი შენს პროექტში და ჩაწერე წინა მაგალითის ორი print(). თუ VS Code-ს იყენებ, დააყენე Microsoft-ის Python გაფართოება და აირჩიე ინტერპრეტატორი (Python: Select Interpreter); შემდეგ გამოიყენე Run Python File. PyCharm-ში შექმენი Python Project, გადაამოწმე არჩეული Interpreter, დაამატე hello.py და გაუშვი Run-ით.",
          "Terminal-ით გაშვებისას ჯერ გადადი ფაილის საქაღალდეში (cd), შემდეგ Windows-ზე აკრიფე python hello.py ან py hello.py, ხოლო macOS-ზე — python3 hello.py. ესენი სისტემური ბრძანებებია, თვითონ hello.py-ში არ ჩაიწერება.",
          "თუ ბრძანება არ მუშაობს, ჯერ შეამოწმე Python-ის ინსტალაცია და არჩეული Interpreter; თუ ფაილს ვერ პოულობს, შეამოწმე საქაღალდე და ფაილის სახელი. ქვემოთ მოცემულ გამეორებაში ორივე სისტემას შევეხებით."
        ],
        "code": "print(\"გამარჯობა!\")\nprint(42)",
        "output": "გამარჯობა!\n42",
        "note": "Python კოდის ორი ხაზი ჩაწერე hello.py ფაილში. Windows/macOS-ის გაშვების ბრძანებები ნახე ინსტალაციის ინტერაქტიულ გზამკვლევში."
      },
      {
        "heading": "რა არის ცვლადი (variable)?",
        "paragraphs": [
          "ცვლადი არის სახელი, რომელსაც პროგრამაში გარკვეულ მნიშვნელობას ვუკავშირებთ. მაგალითად, name არის ცვლადის სახელი, ხოლო \"Nino\" — სტრიქონის მნიშვნელობა. ასე ერთსა და იმავე მნიშვნელობას საჭირო ადგილას სახელით მივმართავთ.",
          "= ამ მაგალითში ნიშნავს მინიჭებას (assignment) და არა ტოლობის შემოწმებას. მარცხენა მხარეს არის სახელი, მარჯვენა მხარეს — მნიშვნელობა. print(name) აჩვენებს ცვლადთან დაკავშირებულ მნიშვნელობას და არა სიტყვას name.",
          "ეს მაგალითი იყენებს მხოლოდ უკვე ნასწავლ ტექსტს, print()-ს და ახალ მინიჭებას. f-string და input() ჯერ არ გვჭირდება."
        ],
        "code": "name = \"Nino\"\nprint(name)",
        "output": "Nino",
        "note": "სიტყვა name თვითონ ცვლადის სახელია; ტექსტი \"Nino\" — მისი მნიშვნელობა."
      },
      {
        "heading": "რიცხვები, ხელახლა მინიჭება და სახელების წესები",
        "paragraphs": [
          "რიცხვის შესანახად ბრჭყალები არ არის საჭირო: age = 20. ამის შემდეგ print(age) გამოიტანს 20-ს. ამ ეტაპზე საკმარისია განვასხვავოთ რიცხვი 20 და ტექსტი \"20\".",
          "ცვლადის მნიშვნელობა შეიძლება შეიცვალოს: ჯერ x = 3, შემდეგ x = 7. რადგან მეორე მინიჭება მოგვიანებით შესრულდა, print(x) გამოიტანს 7-ს.",
          "სახელი შეიძლება შეიცავდეს ასოებს, ციფრებს და ქვედა ტირეს (_), მაგრამ ციფრით არ უნდა იწყებოდეს. Python-ში სახელების რეგისტრი მნიშვნელოვანია: name და Name განსხვავებული სახელებია. სახელში დეფისი (-) ვერ იქნება, რადგან Python მას მინუსის ოპერატორად აღიქვამს."
        ],
        "code": "age = 20\nx = 3\nx = 7\nuser_name = \"Ana\"\nprint(age)\nprint(x)\nprint(user_name)",
        "output": "20\n7\nAna",
        "note": "ამ გაკვეთილში ჯერ არ შემოგვაქვს f-string, input(), if, სიები ან ციკლები — მათ ცალკე, სრულ თემებში შევისწავლით."
      },
      {
        "heading": "გამეორება: მაგალითი თავიდან ბოლომდე",
        "paragraphs": [
          "ჯერ ყურადღებით წაიკითხე მაგალითი და საკუთარი სიტყვებით ახსენი თითოეული ხაზი: სად იქმნება ცვლადი, სად ენიჭება ახალი მნიშვნელობა და რას ბეჭდავს print().",
          "ამის შემდეგ გადადი ქვემოთ მოცემულ კითხვებზე. კითხვები ეხება ამავე გაკვეთილის ყველა მთავარ საკითხს — Python-ის დანიშნულებას, Terminal-ს, print()-ს, ცვლადებს და კოდის შედეგის გააზრებას."
        ],
        "code": "name = \"Ana\"\nage = 18\nprint(name)\nprint(age)\nage = 19\nprint(age)",
        "output": "Ana\n18\n19",
        "note": "წაიკითხე ყოველი ხაზი შესრულების რიგით. პირველი print(age) ჯერ 18-ს აჩვენებს; შემდგომი მინიჭების შემდეგ მეორედ 19 დაიბეჭდება."
      }
    ],
    "terms": [
      [
        "Program",
        "პროგრამა — ინსტრუქციების ნაკრები"
      ],
      [
        "Programming language",
        "პროგრამირების ენა — კოდის ჩაწერის წესების სისტემა"
      ],
      [
        "Terminal",
        "ტერმინალი — ბრძანებების ტექსტური გარემო"
      ],
      [
        "Interpreter",
        "ინტერპრეტატორი — Python-ის კოდის შემსრულებელი"
      ],
      [
        "Script",
        "სკრიპტი — ფაილში შენახული პროგრამა"
      ],
      [
        "print()",
        "ჩაშენებული ფუნქცია მონაცემის გამოსატანად"
      ],
      [
        "String",
        "სტრიქონი — ტექსტური მნიშვნელობა"
      ],
      [
        "Variable",
        "ცვლადი — მნიშვნელობასთან დაკავშირებული სახელი"
      ],
      [
        "Assignment",
        "მინიჭება — მნიშვნელობის სახელთან დაკავშირება"
      ],
      [
        "IDE",
        "ინტეგრირებული სამუშაო გარემო — პროგრამის წერისა და გაშვების ხელსაწყოები"
      ],
      [
        "Extension",
        "გაფართოება — დამატებითი ფუნქციები რედაქტორში"
      ],
      [
        "PowerShell",
        "Windows-ის ბრძანებების გარემო"
      ],
      [
        "Interpreter selection",
        "Python-ის იმ ვერსიის/გარემოს არჩევა, რომლითაც კოდი გაეშვება"
      ]
    ],
    "questions": [
      {
        "tag": "საფუძვლები",
        "q": "რა არის Python?",
        "options": [
          "პროგრამირების ენა",
          "მხოლოდ კოდის რედაქტორი",
          "ოპერაციული სისტემა"
        ],
        "answer": 0,
        "why": "Python პროგრამირების ენაა; რედაქტორი კოდის დაწერაში გეხმარება."
      },
      {
        "tag": "საფუძვლები",
        "q": "რა არის პროგრამა?",
        "options": [
          "მხოლოდ ფაილის სახელი",
          "ინსტრუქციების ნაკრები",
          "მხოლოდ ვებგვერდი"
        ],
        "answer": 1,
        "why": "პროგრამა კომპიუტერისთვის დაწერილი ინსტრუქციების ერთობლიობაა."
      },
      {
        "tag": "გარემო",
        "q": "რა არის Python interpreter-ის მთავარი დანიშნულება?",
        "options": [
          "სურათის დამუშავება",
          "ტერმინალის ფერის შეცვლა",
          "Python-ის კოდის შესრულება"
        ],
        "answer": 2,
        "why": "ინტერპრეტატორი ასრულებს Python-ის კოდს."
      },
      {
        "tag": "გარემო",
        "q": "რომელი ბრძანებები გამოდგება Python 3-ის ვერსიის შესამოწმებლად შესაბამის სისტემაზე?",
        "options": [
          "Windows: python --version (ან py --version); macOS: python3 --version",
          "ორივე სისტემაზე მხოლოდ print(--version)",
          "ორივე სისტემაზე მხოლოდ install python"
        ],
        "answer": 0,
        "why": "Windows-ზე ჩვეულებრივ python/py გამოიყენება, macOS-ზე — python3. გაშვებისას კონკრეტული ინსტალაციის კონფიგურაციაც მნიშვნელოვანია."
      },
      {
        "tag": "ფაილები",
        "q": "რომელია Python-ის კოდის ფაილის გავრცელებული გაფართოება?",
        "options": [
          ".jpg",
          ".py",
          ".css"
        ],
        "answer": 1,
        "why": "Python-ის კოდის ფაილები ხშირად .py გაფართოებით ინახება."
      },
      {
        "tag": "print()",
        "q": "რა გამოჩნდება კოდის გაშვებისას?",
        "code": "print(\"გამარჯობა!\")",
        "options": [
          "გამარჯობა!",
          "print",
          "შეცდომა"
        ],
        "answer": 0,
        "why": "print() ფრჩხილებში გადაცემულ ტექსტს ბეჭდავს."
      },
      {
        "tag": "კოდის ანალიზი",
        "q": "რა იქნება ამ ორი print()-ის შედეგი?",
        "code": "print(\"პირველი\")\nprint(\"მეორე\")",
        "options": [
          "პირველი და მეორე ერთ ხაზზე",
          "პირველი\nმეორე",
          "არაფერი"
        ],
        "answer": 1,
        "why": "ორი print() სტანდარტულად ცალ-ცალკე ხაზზე გამოყოფს მნიშვნელობებს."
      },
      {
        "tag": "ცვლადები",
        "q": "რას ნიშნავს ეს კოდი?",
        "code": "name = \"Nino\"",
        "options": [
          "name-ს უკავშირდება ტექსტი \"Nino\"",
          "Python ტექსტს ავტომატურად ბეჭდავს",
          "name წაიშლება"
        ],
        "answer": 0,
        "why": "= მინიჭების ოპერატორია. მნიშვნელობა მხოლოდ print()-ით გამოჩნდება ეკრანზე."
      },
      {
        "tag": "კოდის ანალიზი",
        "q": "რას დაბეჭდავს პროგრამა?",
        "code": "age = 20\nprint(age)",
        "options": [
          "age",
          "\"20\" ბრჭყალებიანად",
          "20"
        ],
        "answer": 2,
        "why": "print(age) ბეჭდავს ცვლადის რიცხვით მნიშვნელობას 20."
      },
      {
        "tag": "კოდის ანალიზი",
        "q": "რას დაბეჭდავს პროგრამა ხელახალი მინიჭების შემდეგ?",
        "code": "x = 3\nx = 7\nprint(x)",
        "options": [
          "3",
          "7",
          "3 და 7"
        ],
        "answer": 1,
        "why": "x-ს მეორე მინიჭებით ახალი მნიშვნელობა 7 უკავშირდება."
      },
      {
        "tag": "ცვლადის სახელები",
        "q": "რომელი ცვლადის სახელი შეიძლება გამოვიყენოთ Python-ში?",
        "options": [
          "2name",
          "user-name",
          "user_name"
        ],
        "answer": 2,
        "why": "user_name დასაშვებია; სახელი ციფრით არ იწყება და დეფისს არ შეიცავს."
      },
      {
        "tag": "კოდის ანალიზი",
        "q": "რას დაბეჭდავს ეს პროგრამა?",
        "code": "name = \"Ana\"\nprint(name)\nname = \"Nino\"\nprint(name)",
        "options": [
          "Ana\nNino",
          "ორჯერ Ana",
          "მხოლოდ Nino"
        ],
        "answer": 0,
        "why": "პირველი print() ძველ მნიშვნელობას აჩვენებს, მეორე — ახალს."
      },
      {
        "tag": "გარემოს დაყენება",
        "q": "VS Code-ში Python-ის კოდის გასაშვებად რა არის საჭირო?",
        "options": [
          "მხოლოდ VS Code-ის დაყენება",
          "Python-ის ინტერპრეტატორი და Python extension-ის დაყენება/არჩევა",
          "მხოლოდ ბრაუზერი"
        ],
        "answer": 1,
        "why": "VS Code რედაქტორია; რეალურად კოდს Python-ის ინტერპრეტატორი ასრულებს, გაფართოება კი ინტეგრაციას უზრუნველყოფს."
      },
      {
        "tag": "გარემოს დაყენება",
        "q": "რომელი ორი არჩევანი წარმოადგენს კოდის დასაწერ გარემოს?",
        "options": [
          "PyCharm და Visual Studio Code",
          "Python და .py",
          "PowerShell და print()"
        ],
        "answer": 0,
        "why": "PyCharm არის IDE, ხოლო VS Code — კოდის რედაქტორი Python-ის გაფართოებით."
      },
      {
        "tag": "გაშვება",
        "q": "შენი ფაილი hello.py არის მიმდინარე საქაღალდეში. რომელი ბრძანების გაშვება შეგიძლია macOS-ის Terminal-ში?",
        "code": "print(\"გამარჯობა!\")",
        "options": [
          "python3 hello.py",
          "print hello.py",
          "python3 --delete hello.py"
        ],
        "answer": 0,
        "why": "python3 hello.py ფაილს Python-ის ინტერპრეტატორით ასრულებს; print() კი ფაილის შიგნით წერია."
      },
      {
        "tag": "გაშვება",
        "q": "Windows-ის PowerShell-ში Python დაყენებულია და python ბრძანება მუშაობს. როგორ გაუშვებ hello.py-ს?",
        "options": [
          "python hello.py",
          "python3 --remove hello.py",
          "print(hello.py)"
        ],
        "answer": 0,
        "why": "python hello.py უშვებს ფაილს; ზოგ Windows გარემოში ასევე მუშაობს py hello.py."
      }
    ],
    "practice": {
      "title": "დაწერე პირველი პატარა პროგრამა",
      "prompt": "შექმენი name ცვლადი შენი სახელით და age ცვლადი შენი ასაკით. დაბეჭდე ჯერ name, შემდეგ age. შემდეგ age-ს ახალი რიცხვი მიანიჭე და კიდევ ერთხელ დაბეჭდე. გამოიყენე მხოლოდ = და print(), რომლებიც ამ გაკვეთილში ვისწავლეთ. კოდი გაუშვი Python 3-ში.",
      "starter": "",
      "solution": "name = \"Ana\"\nage = 18\nprint(name)\nprint(age)\nage = 19\nprint(age)",
      "type": "code"
    },
    "source": "https://docs.python.org/3/tutorial/introduction.html"
  },

  {
    slug: 'data-and-arithmetic',
    title: 'მონაცემთა ტიპები და არითმეტიკა',
    subtitle: 'int, float, str, bool — რიცხვებთან პირველი გამოთვლები და ტიპების განსხვავება',
    duration: '80–100 წუთი', prerequisites: ['introduction'],
    objectives: ['განასხვავებ ოთხ ძირითად ტიპს', 'შეძლებ რიცხვების შეკრებას, გამოკლებას, გამრავლებასა და გაყოფას', 'გაიგებ, რატომ არ უნდა ავურიოთ ტექსტი და რიცხვი', 'თავად გამოითვლი შეკვეთის ჯამს'],
    sections: [
      {heading:'რა არის მონაცემთა ტიპი?', paragraphs:['მნიშვნელობას აქვს ტიპი (data type), რომელიც განსაზღვრავს, რა სახის მონაცემთან მუშაობს პროგრამა. ამჯერად გავეცნობით ოთხ ტიპს: int — მთელი რიცხვი; float — ათწილადი; str — ტექსტი; bool — True ან False.','ბრჭყალებში ჩაწერილი "25" ტექსტია და არა რიცხვი 25. ამიტომ ერთი და იგივე ნიშნების განსხვავებული ჩაწერა განსხვავებულ შედეგს იძლევა.'],code:'age = 25\nheight = 1.75\nname = "Ana"\nis_student = True\nprint(age)\nprint(height)',output:'25\n1.75',note:'True და False იწყება დიდი ასოთი. მათი გამოყენება პირობების შესწავლისას კიდევ შეგვხვდება.'},
      {heading:'შეკრება, გამოკლება და გამრავლება', paragraphs:['რიცხვებთან შეგვიძლია არითმეტიკული ოპერაციების შესრულება: + შეკრება, - გამოკლება, * გამრავლება. გამრავლების ნიშანი *-ია და არა x.','თუ price არის 12 და quantity — 3, გამოთქმა price * quantity უდრის 36-ს. ამ გამოთქმის შედეგიც შეგვიძლია შევინახოთ ახალ ცვლადში.'],code:'price = 12\nquantity = 3\ntotal = price * quantity\nprint(total)',output:'36',note:'ჯერ გამრავლება სრულდება, შემდეგ მისი შედეგი ენიჭება total ცვლადს.'},
      {heading:'გაყოფა და შედეგის ტიპი', paragraphs:['/ არის ჩვეულებრივი გაყოფა, რომელიც Python 3-ში აბრუნებს float მნიშვნელობას, მათ შორის 8 / 2-ის შემთხვევაშიც. // არის მთელ ნაწილზე (floor) გაყოფა, ხოლო % — ნაშთი. უარყოფით რიცხვებზე // დამრგვალებას ქვემოთ, უარყოფითი უსასრულობისკენ აკეთებს.','ამ ეტაპზე მნიშვნელოვანია, რომ / და // ერთი და იგივე არ არის.'],code:'print(7 / 2)\nprint(7 // 2)\nprint(7 % 2)',output:'3.5\n3\n1',note:'7 / 2 გვაძლევს 3.5-ს, 7 // 2 — 3-ს და 7 % 2 — ნაშთ 1-ს.'},
      {heading:'ტექსტი და რიცხვი არ აურიო', paragraphs:['Python-ში "5" + "2" ტექსტებს აერთიანებს და გვაძლევს "52"-ს. ხოლო 5 + 2 რიცხვებს კრებს და გვაძლევს 7-ს.','რიცხვთან ტექსტის + ნიშნით შეერთების მცდელობამ შეიძლება TypeError გამოიწვიოს. ჯერ გავიგოთ განსხვავება; გარდაქმნას მოგვიანებით ვისწავლით.'],code:'print(5 + 2)\nprint("5" + "2")',output:'7\n52',note:'TypeError ნიშნავს, რომ მოქმედებაში გამოყენებული მნიშვნელობების ტიპები ამ ფორმით შეუთავსებელია.'},
      {heading:'გამეორება და პრაქტიკული გათვლა', paragraphs:['გაარჩიე, რომელი ცვლადია int, float, str ან bool. შემდეგ დაფიქრდი, რა რიგით სრულდება მინიჭება და გამრავლება.','ქვემოთ ყველა მაგალითი მხოლოდ ამ და წინა გაკვეთილებში ახსნილ სინტაქსს იყენებს.'],code:'price = 12\ncount = 3\ntotal = price * count\nprint(total)',output:'36',note:'გადაამოწმე საკუთარ თავთან, რატომ იბეჭდება 36 და არა ტექსტი "123".'}
    ],
    terms:[['Integer (int)','მთელი რიცხვი'],['Float','ათწილადი რიცხვი'],['String (str)','ტექსტური ტიპი'],['Boolean (bool)','ლოგიკური ტიპი'],['Expression','გამოთქმა'],['Operator','ოპერატორი']],
    questions:[
      {tag:'ტიპები',q:'რომელია მთელი რიცხვი (int)?',options:['"12"','12','12.5'],answer:1,why:'12 ბრჭყალების გარეშე მთელი რიცხვია.'},
      {tag:'ტიპები',q:'რომელი მნიშვნელობაა bool?',options:['True','"True"','1.5'],answer:0,why:'True არის ლოგიკური მნიშვნელობა; "True" ტექსტია.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'print(7 / 2)',options:['3','3.5','4'],answer:1,why:'ჩვეულებრივი გაყოფა 3.5-ს აბრუნებს.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'print(7 // 2)',options:['3','3.5','1'],answer:0,why:'// აბრუნებს გაყოფის შედეგის ქვედა მთელ მნიშვნელობას.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'print("5" + "2")',options:['7','52','შეცდომა'],answer:1,why:'ორ ტექსტს + აერთიანებს.'},
      {tag:'ოპერატორები',q:'რომელია Python-ში გამრავლების ოპერატორი?',options:['x','*','×'],answer:1,why:'Python-ში გამრავლებას * აღნიშნავს.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'price = 9\ncount = 2\nprint(price * count)',options:['18','92','11'],answer:0,why:'9 გამრავლებული 2-ზე უდრის 18-ს.'},
      {tag:'შეცდომის გაგება',q:'რატომ იწვევს "5" + 2 ტიპების შეცდომას?',options:['რადგან 5 მეტია 2-ზე','ტექსტსა და მთელ რიცხვს ამ სახით ვერ ვკრებთ','რადგან print() აკლია'],answer:1,why:'str და int + ოპერაციით პირდაპირ ვერ ერთიანდება.'},
      {tag:'ტიპები',q:'რომელია float?',options:['4','4.0','"4.0"'],answer:1,why:'4.0 ათწილადი ტიპის მნიშვნელობაა.'},
      {tag:'ოპერატორები',q:'რა არის 7 % 2?',options:['3','1','3.5'],answer:1,why:'7-ის 2-ზე გაყოფის ნაშთი 1-ია.'}
    ],
    practice:{title:'შეკვეთის ჯამის გამოთვლა',prompt:'შექმენი price = 12 და quantity = 3, გამოთვალე total = price * quantity და დაბეჭდე total. ნუ დაბეჭდავ მხოლოდ მზა 36-ს.',starter:'',solution:'price = 12\nquantity = 3\ntotal = price * quantity\nprint(total)',type:'code'},
    source:'https://docs.python.org/3/tutorial/introduction.html'
  },
  {
    slug:'conditions',title:'შედარებები და if / else',subtitle:'როგორ იღებს პროგრამა გადაწყვეტილებას პირობის მიხედვით',duration:'90–120 წუთი',prerequisites:['data-and-arithmetic'],
    objectives:['განასხვავებ = და == ნიშნებს','გამოიყენებ შედარების ოპერატორებს','გაიგებ True/False-ის მნიშვნელობას','დაწერ if/else პირობას სწორი შეწევით'],
    sections:[
      {heading:'მინიჭება და შედარება',paragraphs:['= ნიშნავს მინიჭებას: age = 18 ცვლადს 18-ს უკავშირებს. == ამოწმებს ორი მნიშვნელობის ტოლობას და აბრუნებს True ან False.','სხვა შედარებებია != (არ უდრის), > (მეტია), < (ნაკლებია), >= (მეტია ან ტოლია), <= (ნაკლებია ან ტოლია).'],code:'age = 18\nprint(age == 18)\nprint(age > 20)',output:'True\nFalse',note:'== განსხვავდება =-სგან; ეს განსხვავება Python-ის საფუძველია.'},
      {heading:'if — კოდის შესრულება პირობით',paragraphs:['if ამოწმებს პირობას. როდესაც პირობა True-ა, შესრულდება მასზე დამოკიდებული, შეწეული კოდი. პირობის ბოლოს საჭიროა ორწერტილი :.','Python-ში შეწევა კოდის ნაწილია და არა უბრალოდ გაფორმება. ჩვეულებრივ ვიყენებთ ოთხ სივრცეს.'],code:'age = 18\nif age >= 18:\n    print("სრულწლოვანი")',output:'სრულწლოვანი',note:'if-ის შემდეგ ერთი შეწეული print() წერია — ის სრულდება მხოლოდ ჭეშმარიტი პირობისას.'},
      {heading:'else — ალტერნატიული გზა',paragraphs:['else სრულდება, თუ if-ის პირობა False აღმოჩნდა. else-ს საკუთარი პირობა არ აქვს. მასაც სჭირდება ორწერტილი.','ამ მაგალითში ასაკი 17-ია, ამიტომ if-ის შიდა კოდი არ შესრულდება, else-ის შიდა კოდი კი შესრულდება.'],code:'age = 17\nif age >= 18:\n    print("სრულწლოვანი")\nelse:\n    print("არასრულწლოვანი")',output:'არასრულწლოვანი',note:'if-ისა და else-ის ბლოკებს ერთსა და იმავე დონეზე ვწერთ.'},
      {heading:'elif — დამატებითი პირობა',paragraphs:['თუ ორზე მეტი შესაძლო გზა გაქვს, შეგიძლია გამოიყენო elif — დამატებითი პირობის შესამოწმებლად.','პირობები ზედიზედ მოწმდება; პირველივე True განშტოება სრულდება და დანარჩენი გამოტოვებულია.'],code:'score = 85\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',output:'B',note:'score=85-ისას პირველი პირობა False-ია, მეორე კი True.'},
      {heading:'შეჯამება',paragraphs:['ყოველთვის ჰკითხე საკუთარ თავს: რა პირობა მოწმდება? არის True თუ False? რომელი შეწეული ბლოკი შესრულდება?','სავარჯიშოში გამოიყენე უკვე ნასწავლი ცვლადები და if/else. input() ჯერ საჭირო არ არის.'],code:'number = 5\nif number > 0:\n    print("დადებითია")\nelse:\n    print("არ არის დადებითი")',output:'დადებითია',note:'ეს მაგალითი დამწყების დონეზეა და ჯერ არ ეხება ფუნქციებს ან ციკლებს.'}
    ],
    terms:[['Condition','პირობა'],['Comparison','შედარება'],['Boolean','ლოგიკური მნიშვნელობა'],['Indentation','შეწევა'],['Branch','განშტოება'],['Else','სხვა შემთხვევაში']],
    questions:[
      {tag:'სინტაქსი',q:'რომელი ნიშანია ტოლობის შემოწმება?',options:['=','==','=>'],answer:1,why:'== ადარებს მნიშვნელობებს, = ანიჭებს მნიშვნელობას.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'age = 17\nprint(age >= 18)',options:['True','False','17'],answer:1,why:'17 ნაკლებია 18-ზე.'},
      {tag:'სინტაქსი',q:'რა დგას if პირობის ბოლოს?',options:[';','.',':'],answer:2,why:'if პირობა მთავრდება ორწერტილით.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'x = 5\nif x > 3:\n    print("კი")\nelse:\n    print("არა")',options:['კი','არა','ორივე'],answer:0,why:'5 > 3 ჭეშმარიტია.'},
      {tag:'შეწევა',q:'რატომ არის if-ის სხეულში თანმიმდევრული შეწევა მნიშვნელოვანი?',options:['ეს მხოლოდ სილამაზისთვისაა','ის კოდის ბლოკს განსაზღვრავს','Python ყველაფერს ერთ ხაზზე ასრულებს'],answer:1,why:'Python კოდის ბლოკებს შეწევით გამოყოფს. ოთხი სივრცე გავრცელებული სტილია (PEP 8), თუმცა სინტაქსი თანმიმდევრულ შეწევას მოითხოვს და არა აუცილებლად ოთხ სივრცეს.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'score = 81\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")',options:['A','B','C'],answer:1,why:'81 >= 80 ჭეშმარიტია, პირველი პირობა კი არა.'},
      {tag:'შედარება',q:'რას ნიშნავს != ?',options:['უდრის','არ უდრის','მეტია'],answer:1,why:'!= ნიშნავს არ უდრის.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'x = 10\nprint(x <= 10)',options:['False','True','10'],answer:1,why:'10 ნაკლები ან ტოლია 10-ის.'},
      {tag:'კონცეფცია',q:'როდის სრულდება else?',options:['ყოველთვის','როდესაც წინა if/elif პირობები არ შესრულდა','მხოლოდ როდესაც x=0'],answer:1,why:'else ალტერნატიული განშტოებაა.'},
      {tag:'შედარება',q:'რას ნიშნავს >= ?',options:['მეტია ან ტოლია','ნაკლებია ან ტოლია','არ უდრის'],answer:0,why:'>= ნიშნავს მეტია ან ტოლია.'}
    ],
    practice:{title:'ასაკის მიხედვით პასუხი',prompt:'შექმენი age = 17. დაწერე if/else: თუ ასაკი 18 ან მეტია, დაბეჭდე "სრულწლოვანი", სხვა შემთხვევაში — "არასრულწლოვანი". ნუ დაბეჭდავ უბრალოდ მზა ტექსტს პირობის გარეშე.',starter:'',solution:'age = 17\nif age >= 18:\n    print("სრულწლოვანი")\nelse:\n    print("არასრულწლოვანი")',type:'code'},source:'https://docs.python.org/3/tutorial/controlflow.html'
  },
  {
    slug:'loops',title:'ციკლები — for და while',subtitle:'როგორ შევასრულოთ ერთი მოქმედება რამდენჯერმე',duration:'90–120 წუთი',prerequisites:['conditions'],
    objectives:['გაიგებ განმეორების საჭიროებას','გამოიყენებ for-სა და range()-ს','გაიგებ while პირობას','აირიდებ უსასრულო ციკლს'],
    sections:[
      {heading:'რატომ გვჭირდება ციკლი?',paragraphs:['ერთი და იმავე ბრძანების ხელით ათჯერ გადაწერის ნაცვლად ვიყენებთ ციკლს (loop).','ციკლი საშუალებას გვაძლევს ერთი ბლოკი განმეორებით შევასრულოთ. პირველი მაგალითი მხოლოდ ხუთ რიცხვს ბეჭდავს.'],code:'print(1)\nprint(2)\nprint(3)',output:'1\n2\n3',note:'შემდეგ ეტაპზე ამ სამ ხაზს ციკლით ჩავანაცვლებთ.'},
      {heading:'for და range()',paragraphs:['for ყოველი გამეორებისას ცვლადს ანიჭებს შემდეგ მნიშვნელობას. range(1, 4) იძლევა 1, 2, 3 რიცხვებს, რადგან ბოლო საზღვარი 4 გამორიცხულია.','for-ის შემდეგ საჭიროა ორწერტილი და შეწეული სხეული.'],code:'for number in range(1, 4):\n    print(number)',output:'1\n2\n3',note:'range(1, 4) არ შეიცავს 4-ს.'},
      {heading:'while — განმეორება პირობის მიხედვით',paragraphs:['while ამოწმებს პირობას ყოველი გამეორების წინ. სანამ პირობა True-ა, სხეული სრულდება.','განსაკუთრებით მნიშვნელოვანია ცვლადის განახლება, რათა ციკლი საჭირო დროს გაჩერდეს.'],code:'count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1',output:'1\n2\n3',note:'თუ count არ გაიზრდება, პირობა მუდმივად True დარჩება და ციკლი არ დასრულდება.'},
      {heading:'შეჯამება და შეცდომები',paragraphs:['for გამოგვადგება ცნობილი სიგრძის რიცხვითი მიმდევრობის გავლაზე, ხოლო while — მაშინ, როცა გამეორება პირობაზეა დამოკიდებული.','შეამოწმე სამი რამ: საწყისი მნიშვნელობა, შეჩერების პირობა და ცვლადის განახლება.'],code:'for n in range(1, 6):\n    print(n)',output:'1\n2\n3\n4\n5',note:'ეს იქნება შენი პრაქტიკული დავალების საფუძველი.'}
    ],
    terms:[['Loop','ციკლი'],['Iteration','გამეორება'],['Range','დიაპაზონი'],['Condition','პირობა'],['Infinite loop','უსასრულო ციკლი']],
    questions:[
      {tag:'for',q:'რას ბეჭდავს ეს კოდი?',code:'for n in range(1, 4):\n    print(n)',options:['1\n2\n3','1, 2, 3, 4','მხოლოდ 4'],answer:0,why:'range-ის ბოლო საზღვარი არ შედის მიმდევრობაში.'},
      {tag:'range',q:'რამდენჯერ სრულდება range(5)-ით for ციკლის სხეული?',options:['4','5','6'],answer:1,why:'range(5) მოიცავს 0, 1, 2, 3, 4-ს.'},
      {tag:'while',q:'break-ისა და სხვა ნაადრევი გასვლის გარეშე, როდის სრულდება while ციკლი?',options:['როდესაც პირობა False ხდება','ყოველთვის პირველ გამეორებაზე','მხოლოდ print-ისას'],answer:0,why:'while მუშაობს მანამ, სანამ მისი პირობა True-ა.'},
      {tag:'უსასრულო ციკლი',q:'რა პრობლემაა ამ კოდში?',code:'x = 1\nwhile x < 5:\n    print(x)',options:['x არ იცვლება','print() აკრძალულია','while-ის დაწერა შეუძლებელია'],answer:0,why:'x არ იზრდება, ამიტომ პირობა არ იცვლება.'},
      {tag:'for',q:'რომელი სიმბოლო საჭიროა for ციკლის სათაურის ბოლოს?',options:[':',';','?'],answer:0,why:'for-ის სათაური მთავრდება ორწერტილით.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'for x in range(2, 5):\n    print(x)',options:['2\n3\n4','2\n3\n4\n5','5'],answer:0,why:'range(2,5) შედგება 2, 3, 4-ისგან.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'x = 1\nwhile x < 3:\n    print(x)\n    x = x + 1',options:['1\n2','1\n2\n3','მხოლოდ 3'],answer:0,why:'x=3-ისას პირობა False-ია.'},
      {tag:'for',q:'რა არის n ამ მაგალითში?',code:'for n in range(3):\n    print(n)',options:['ციკლის ცვლადი','ფაილის სახელი','შეცდომა'],answer:0,why:'n თითოეულ გამეორებაზე იღებს ახალ მნიშვნელობას.'},
      {tag:'while',q:'რა უნდა შეამოწმო უსასრულო ციკლის თავიდან ასაცილებლად?',options:['პირობის შეცვლის შესაძლებლობა','კოდის ფერი','ფაილის გაფართოება'],answer:0,why:'პირობა საბოლოოდ False უნდა გახდეს ან ციკლი სხვაგვარად უნდა შეწყდეს.'},
      {tag:'კოდის ანალიზი',q:'რა დაიბეჭდება?',code:'for x in range(1, 2):\n    print(x)',options:['1','1 და 2','არც არაფერი'],answer:0,why:'range(1, 2) მხოლოდ 1-ს შეიცავს.'}
    ],
    practice:{title:'რიცხვების გამოტანა 1-დან 5-მდე',prompt:'დაწერე for ციკლი range(1, 6)-ით და თითოეული რიცხვი დაბეჭდე ცალკე ხაზზე. ნუ დაბეჭდავ ხუთივე რიცხვს ხელით დაწერილი print()-ებით.',starter:'',solution:'for number in range(1, 6):\n    print(number)',type:'code'},source:'https://docs.python.org/3/tutorial/controlflow.html'
  },
  ...extendedPythonLessons.filter(lesson => lesson.slug !== 'interview-python'),
  ...advancedPythonLessons,
  ...extendedPythonLessons.filter(lesson => lesson.slug === 'interview-python')
] as PythonLesson[];
const pythonPracticeExpectedOutputs: Record<string,string> = {
  "introduction": "Ana\n18\n19",
  "data-and-arithmetic": "36",
  "conditions": "არასრულწლოვანი",
  "loops": "1\n2\n3\n4\n5",
  "lists": "35",
  "strings": "nino",
  "input-and-conversion": "20",
  "functions": "12",
  "return-and-guards": "120",
  "dictionaries": "90",
  "tuples-and-sets": "[1, 2, 3]",
  "references-and-copy": "[10, 20]\n[10, 20, 30]",
  "identity-and-equality": "True\nFalse\nTrue",
  "boolean-and-truthiness": "ცარიელია",
  "formatting": "Total: 37.50",
  "errors-and-debugging": "არასწორი რიცხვი",
  "algorithms-counting": "2",
  "scope-and-defaults": "12",
  "modules-and-venv": "9.0",
  "interview-python": "6",
  "comprehensions": "[4, 16, 36]",
  "oop-classes": "Python: 120",
  "oop-inheritance": "12\n25",
  "files-pathlib": "Python\nPractice",
  "json-csv": "student",
  "advanced-functions": "35",
  "iterators-generators": "[4, 6, 8]",
  "decorators": "Hello: Nino",
  "exceptions-context": "5.0\nDivision by zero",
  "type-hints-dataclasses": "True",
  "testing-unittest": "OK",
  "asyncio-basics": "[2, 3]",
  "stdlib-tools": "2",
  "regex-and-logging": "True",
  "project-packaging": "404error ready",
  "security-quality": "80",
  "capstone-python": "1"
};

for (const lesson of pythonLessons) {
  lesson.practice.expectedOutput ??= pythonPracticeExpectedOutputs[lesson.slug];
}

export const getPythonLesson = (slug:string) => pythonLessons.find(lesson=>lesson.slug===slug);
