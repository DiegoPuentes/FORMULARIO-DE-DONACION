import requests

# Lista de códigos ISO de países de América y Europa
codes = [
    "co", "ar", "mx", "us", "br", "cl", "pe", "ec", "ve", "uy", "py", "bo", "ca", "cr", "cu", "do", "gt", "hn", "ni", "pa", "sv", "bs", "bb", "bz", "gy", "ht", "jm", "sr", "tt",
    "es", "fr", "de", "it", "gb", "pt", "nl", "be", "ch", "at", "se", "no", "dk", "fi", "ie", "pl", "cz", "hu", "gr", "ro", "bg", "ru", "ua", "tr", "ee", "lv", "lt", "sk", "si", "hr", "rs", "ba", "mk", "al", "md", "mt", "lu", "li", "mc", "sm", "ad", "va"
]

for code in codes:
    url = f"https://flagcdn.com/24x18/{code}.png"
    r = requests.get(url)
    if r.status_code == 200:
        with open(f"assets/flags/{code}.png", "wb") as f:
            f.write(r.content)
        print(f"Descargada: {code}.png")
    else:
        print(f"Error: {code}") 