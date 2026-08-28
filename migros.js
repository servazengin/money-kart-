let mesaj = 
`
Migros'a hoşgeldiniz.
Money Kartınız varmı ?
1-Evet
2-Hayır
`;
const urunler = [
    {
        urunIsmi : "Süt",
        fiyat : 15
    },
    {
        urunIsmi : "Bebek Bezi",
        fiyat: 100
    },
    {
        urunIsmi : "Kuşbaşı",
        fiyat : 220
    }
]

let sonuc = confirm(mesaj);
let odenecekTutar;

if(sonuc){
    //Money kartı vardır.
    let numara = Number(prompt("Numaranızı  Giriniz :"));
    

    const musteri = new Musteri(true,numara,urunler);
    
     odenecekTutar = musteri.hesapla();

   alert(
    `Müşteri Bilgileri : ${musteri.getNumara()}
    İndirim Oranı : %${musteri.getIndirimOrani()}
    İndirim Tutarı : ${musteri.getIndirimTutari()}
    Ödenecek Tutar : ${odenecekTutar}
    `);


}else{
    const musteri = new Musteri(null,null,urunler);
    odenecekTutar = musteri.hesapla();
    alert(`Ödenecek Tutar : ${odenecekTutar}`)
}
