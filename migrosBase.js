class migrosBase {
    constructor(kartVarmi, numara, urunler) {
        this.kartVarmi = kartVarmi;
        this.numara = numara;
        this.urunler = urunler;
        this.indirimOrani = 0;
        this.indirimTutari = 0;
    }

    getNumara() {
        return this.numara;
    }

    getKartVarmi() {
        return this.kartVarmi;
    }

    getUrunler() {
        return this.urunler;
    }

    getIndirimOrani() {
        return this.indirimOrani;
    }

    getIndirimTutari() {
        return this.indirimTutari;
    }

    hesapla() {
        let toplam = 0;

        for (let urun of this.urunler) {
            toplam += urun.fiyat;
        }

        this.indirimOrani = 0;
        this.indirimTutari = 0;

        // Money kartı varsa örnek olarak %10 indirim uygulanıyor
        if (this.kartVarmi) {
            this.indirimOrani = 10;
            this.indirimTutari = toplam * 0.1;
            toplam = toplam * 0.9;
        }

        return toplam;
    }
}