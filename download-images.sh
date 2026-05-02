#!/bin/bash
# ============================================================
# WELD BOSS — Download Stitch Design Images
# Run this once from the project root: ./download-images.sh
# ============================================================

DIR="public/images"
mkdir -p "$DIR"

echo "Downloading Stitch images into $DIR..."

# 1. Hero welder portrait (desktop) — leather jacket, lifting welding mask
curl -sL "https://lh3.googleusercontent.com/aida/ADBb0uhBCeLVzZJVYO0klzydePiUf439plTltjTcCxp8IuYTXjGEF1peZUx14t-jnX_3TMGTm0vHxiP0QOoUxnMWc4UNmHJJMVH-B36DYGHRQ0UUG-_B9dgQiOzPUGcDwZTlIUujOb0tbhGeoKNGiX-Df6LHi7Jxolg_4VZ4_xhRkseA5tG1K-lW91M6LAgQgV-M2R2v0QLWY7CVjcNsZifkG3c3Ei6p9IeJiDyJld8TDY4nKckwxZBZKKEhPTZVQLMptDXkx33Azc2pjw" -o "$DIR/hero-welder-desktop.jpg"
echo "  ✓ hero-welder-desktop.jpg"

# 2. Hero welder portrait (mobile) — sparks flying, welding torch
curl -sL "https://lh3.googleusercontent.com/aida/ADBb0ugrT_fWvH1138vmtCBHoCvmiGGtROe81-LApMRKS-i3P7U9ZgOjVKGGjFd93B6YNIGEpRyhucsyRsHm_5NkIClF-bbtqR12cCltGOntxEd1Uj8UBfmULCYnWNMLrF7UypS4Q6SSzpGoPT54wrsi7DsCbnT8KW0I4JyS_lVKe2CTZ6GM3NeLuLuWCVET9suP8Wx21I65EB-xVmPfapFn95R6-BrVxk2RzeWVdsZIyhb3UWdG0KgzHv5wO069PALIEEkW44UC9Fhx" -o "$DIR/hero-welder-mobile.jpg"
echo "  ✓ hero-welder-mobile.jpg"

# 3. Avatar — rugged welder in baseball cap
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuCNsFghkjcPnyA1xd_eTbnTFe8wgQLe2IaMspZFhBnVwZsHMLUiQrzDqr5VqUuZm8_XUvxR3lokFNhc9o_5phDdV6_SBHg3a6egRsJ10ZcFN9hyZO8iy7uput2UIoMQ8HdSoEv0xg_RN8T-pFVr7Oj9MJHHeW_9zRx_k80nbNLTQfF_oA8ivIdDNBEuQatjGYVT-tx2uZfdEB0pwd_jJStT9Xrxr9Dyc7AuraLbdQeFIv1r7CdFwUcDMK7mv51KMdWNHat0OLGUhbc" -o "$DIR/avatar-welder.jpg"
echo "  ✓ avatar-welder.jpg"

# 4. Avatar — mining professional in hi-vis
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuBJVjRgxS3dJInXH555PHyr8qSraFyqz0_6qBggixo_3cGAyg05lVx86cNuhOmTLJdVQNlzlQHVVlrUcTDoX-ySUk7OmPHGMsiZT0fyyAY_h2KYxjoBKGsp78FSJ2n89NEufvppNGEp9njDU-rMEEBtBcFKY92DdSMnBPTVfwpci8xN-BdLNeMXgsoE7LotuvGZfJRH9xh-4YIQMXB_H0LIXktVFVfyCYZ5ZHIZUkw0ikNd-6NjTz2eoB9O4WKVqXGTD9bDgbIRllQ" -o "$DIR/avatar-miner.jpg"
echo "  ✓ avatar-miner.jpg"

# 5. Avatar — site manager in hard hat
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuDSXKfcspUprPbUqEHXPZ1LDcvs4Y7eHfwT7raSAqyvOti71KYE_X0XvF1J1k6y2itPtZMOxyVAhoNFQ13QjUn7Wp5I8U7FuR9SzuQH6iczxhIcIp6xsGB59DvcAd-tK32bvL4w8RD52a_slKwTyByiSMlyFllU_UN6t5cR5Qp4fTOiGWhG7K6VdCEY6nxXDmgu8ZP5fUGJuY2X_2fx5cIkvKrL1nqY-8TDxcJiroFQMFJ-QIILkXu2NMFTZ2cEYrOyCRs46fMw_-o" -o "$DIR/avatar-manager.jpg"
echo "  ✓ avatar-manager.jpg"

# 6. TIG welding beads close-up (services page background)
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuCIZd47noM1Co_dbE7tkam4fNOS-Rq8rjsY4a8oqMjc60TApTTNsJIGOVpcVceGT0t4fM2boo3lyb6i3ivp8QjeXXef-a7yKczMZ9b65SKe6j6w77ewBY6r0Tiy95CrN1Rda-9Z7TPpIFXhfWUPU2pnhb1wcEbGPaLaJlk55Lt2qd5KKAfaoPzj9P8eWGZLamc3LsNp0sdEMkT8ZfrjvU3-yariWiH32swhejdRdfM7JcoxX9tDQo_NaVOZ5Ef_ks8hGhR3Tp3WPEM" -o "$DIR/tig-welding-beads.jpg"
echo "  ✓ tig-welding-beads.jpg"

# 7. Mobile welding truck on dusty Perth site
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuCHVxcm64pm3X61Y5GzPYmx6n65KtqQ9_TR20gL4euwELU8jMLOjthSExR7HRJvhDOcqViFL09IGrCwkqkEy_bHeNypmS010qp5QoGPwTfrIFfsepEkKIxQ0aOle3GaVD0nQmNnmnpmjfr6dprpsKj5a2YnWMg5mlCfZS9ufqWtj6ms0W8ngvrfJz-Y06ASweuo-3wMtS4O8ef2e-cBUoYUM7JAZnYrep2FenhBGC9csuTaFfq0Wx56cNRrLxnPYoADKnLSehJVBGA" -o "$DIR/welding-truck.jpg"
echo "  ✓ welding-truck.jpg"

# 8. Boss caricature — comic book style (services "The Boss" section)
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuCox2YJLYkLkMzbHGZxam3ZSRQ76mJsF9QwlLrL7tWIAi7CT2oc_qy4KibPkQZrWr7r0ZIwPF8AyqxDHyOg9gMzWgUERck5KAEEsaUmR9rP-_8NWpFKUYc67hfIRwCLPIhuvb_6nFuSOZgvpwzH-JQcuBSDJumLx579SAo9E2vn9Mqk8I59BUpEo8T-puxlFardd-M-oY6ISmp5J0fdrkZZyzmO0jzGYMrWuZDSKjBp5Z8C8Em5ZICHbMPPH0E4Hf78XGpWtIb7lNY" -o "$DIR/boss-caricature.jpg"
echo "  ✓ boss-caricature.jpg"

# 9. Boss caricature seal — small round version (mobile services)
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuBVY6AbGW4r0yQy7uhO8YFdORrwS_yqXHeZilaGnNfy2kkZ9CZ__AR9R8cy4jijTjFLaaUVPkaq_F8iAHGSxZoBBh1b_pfjaQPRQJoC3OAuuSSUSljXcxD-W4GFHRE7rdbOSyFH3w46qAMRUiMGKmUXce8rF6m-gg4E8kLsb7cikow6yIT3bMZT95Wz14Ck3vpe0yOvExwaHde4a1Wb7A2NYyEEBDf4s53WoQMrPFZANHqfvKYeE8ltDPvrma6b3vytIY_bYGtzSq8" -o "$DIR/boss-caricature-seal.jpg"
echo "  ✓ boss-caricature-seal.jpg"

# 10. Custom fab welding action shot (mobile services)
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuAZmFnreTrmZZtoUzlBOFkcoEyiBFck1lQHsSCBRdABI5HL_pBaVr4O_mw0o-kEc1ilUnV-F80U__GLSigWMFYkGVu5V1BOTyaBDAulF-bGMVcauX3ka5Gm0D1BAxLl0cH-6MCtY8nsB9YNf8HA4vMd2BNceSO0lPR-nJQ5_wtOdWPyPe8oMr0lm_E9jfget0qF62JkmJ9t-wMRt6T_ZdwXlQCtLa-Zldqcl-1fNgSIFKnVgxTPtoOZFgV2_0RHMrXPj-pkt-OCcpA" -o "$DIR/custom-fab-action.jpg"
echo "  ✓ custom-fab-action.jpg"

# 11. Perth industrial zone aerial/map (desktop contact)
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuDkG5KJFtYOo23I4qGOiAP-0zZbJqdu0izL_WGx-nvpZ8ZshkZ8BQJXj8g_aO4zPz_kLaVCIWQvgdWrvOwPDN_i2U5WuUKTu6YxYLsZFPzYxtbaIl9l_9PM1JsSjox_Z8AsQjF-UetzD4k9mwGoYtjyPjIQ--rwm1XURzMgC-D2K8ypqdzsrsF6SZk2uCZJk6zEIG-wqw1SALW6QoTeYUr_Gtk0y0x9nnW9509400rzch__NsrgCrDT_RFWY4Rj1uq3y62MfyOrx6M" -o "$DIR/map-perth-industrial.jpg"
echo "  ✓ map-perth-industrial.jpg"

# 12. Perth map — mobile contact version
curl -sL "https://lh3.googleusercontent.com/aida-public/AB6AXuCrLL6B7JbPZNato3fG-GAsWTJmupd5E9dHe15qlzZujXaeKbs3NpPhmVnjJOBszwRjsGuEBLU8NLsncTyaiURLy_LJ05gBxKzZPv8gQgRdGotbPKBAGsyeotwy-3R4R_x9JStjJ1JQ3ukPhxQsoBUVuPAifhZ8b_aR34EXtlYQqK_crMhNDhugfSdkG_T22iGEMWnegurQW39CrZp3KYRXEonXZ8Ac7AG66ZGtOv6EviRPf1rOWw5DmEQchfGUVFmmQVGo2qmuFXA" -o "$DIR/map-perth-mobile.jpg"
echo "  ✓ map-perth-mobile.jpg"

echo ""
echo "✅ All 12 images downloaded to $DIR/"
echo ""
echo "Image reference guide:"
echo "  hero-welder-desktop.jpg  — Main hero (desktop), welder lifting mask"
echo "  hero-welder-mobile.jpg   — Main hero (mobile), sparks flying"
echo "  avatar-welder.jpg        — Trust avatar 1, rugged welder"
echo "  avatar-miner.jpg         — Trust avatar 2, mining pro in hi-vis"
echo "  avatar-manager.jpg       — Trust avatar 3, site manager hard hat"
echo "  tig-welding-beads.jpg    — MIG/TIG card background, weld beads"
echo "  welding-truck.jpg        — On-site service card, 4x4 truck"
echo "  boss-caricature.jpg      — 'The Boss' section, comic book style"
echo "  boss-caricature-seal.jpg — Small round caricature seal (mobile)"
echo "  custom-fab-action.jpg    — Custom fab card, welding sparks"
echo "  map-perth-industrial.jpg — Contact map, aerial Perth (desktop)"
echo "  map-perth-mobile.jpg     — Contact map, aerial Perth (mobile)"
