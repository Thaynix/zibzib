import CuidadoItem from '../components/CuidadoItem';
import Divider from '../components/Divider';
import { Helmet } from 'react-helmet-async';

import HandWash from '../components/svg/HandWash';
import DripDry from '../components/svg/DripDry';
import DoNotBleach from '../components/svg/DoNotBleach';
import DoNotDryClean from '../components/svg/DoNotDryClean';

export default function AcessoriosPage() {
    return (
        <>
            <Helmet>
                <title>
                    Cuidados com Acessórios Artesanais | ZibZib Brechó
                </title>

                <meta
                    name="description"
                    content="Aprenda como conservar acessórios artesanais, peças de biscuit, cerâmica fria, colares de miçangas e outros itens feitos à mão."
                />
            </Helmet>

            <div className="max-w-2xl my-4">
                <fieldset className="flex flex-col items-center gap-4 p-4 mb-8 border-3 border-ube rounded-lg">
                    <legend className="text-3xl font-bold text-ube px-3 mx-auto">
                        ˙⋆✮
                    </legend>

                    <span className="text-4xl font-bold text-center">
                        Acessórios
                    </span>

                    <span className="text-lg italic text-center">
                        by ZibZib Brechó
                    </span>

                    <div className="flex items-center justify-between sm:justify-center sm:gap-6 w-full">
                        <HandWash
                            className="w-12 h-12"
                            title="Limpeza manual"
                        />
                        <DoNotBleach
                            className="w-12 h-12"
                            title="Não usar produtos químicos"
                        />
                        <DripDry
                            className="w-12 h-12"
                            title="Secagem natural"
                        />
                        <DoNotDryClean
                            className="w-12 h-12"
                            title="Não lavar a seco"
                        />
                    </div>
                </fieldset>

                <h2 className="text-2xl font-bold text-center mb-4">
                    CUIDADOS COM ACESSÓRIOS ARTESANAIS
                </h2>

                <p className="text-justify sm:text-center mb-2 mx-1">
                    Cuidados simples ajudam a preservar a beleza e a
                    durabilidade de acessórios feitos à mão, como peças de
                    biscuit, cerâmica fria, colares de miçangas e outros itens
                    artesanais.
                </p>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Limpeza
                    </h3>

                    <CuidadoItem
                        icon={<HandWash className="w-6 h-6" />}
                        title="Limpeza manual"
                        description="Faça a limpeza com cuidado para evitar danos."
                        items={[
                            'Utilize apenas um pano macio e seco ou levemente umedecido.',
                            'Evite esfregar a peça com força.',
                            'Nunca mergulhe acessórios de biscuit ou cerâmica fria na água.',
                        ]}
                    />

                    <CuidadoItem
                        icon={<DoNotBleach className="w-6 h-6" />}
                        title="Produtos químicos"
                        description="Produtos agressivos podem danificar o acabamento."
                        items={[
                            'Não utilize álcool, acetona, água sanitária ou solventes.',
                            'Evite contato com perfumes, cremes e outros cosméticos.',
                        ]}
                    />
                </section>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Conservação
                    </h3>

                    <CuidadoItem
                        icon={<DripDry className="w-6 h-6" />}
                        title="Umidade"
                        description="Mantenha as peças sempre secas."
                        items={[
                            'Evite guardar acessórios úmidos.',
                            'Proteja as peças da chuva e de ambientes muito úmidos.',
                        ]}
                    />

                    <CuidadoItem
                        icon={<DoNotDryClean className="w-6 h-6" />}
                        title="Manuseio"
                        description="Peças artesanais exigem cuidados no uso diário."
                        items={[
                            'Evite quedas e impactos.',
                            'Não dobre colares ou pulseiras com força.',
                            'Guarde cada acessório separadamente para evitar riscos e emaranhados.',
                        ]}
                    />
                </section>

                <Divider />

                <section className="flex flex-col items-center gap-3">
                    <h3 className="text-2xl font-semibold text-center">
                        Armazenamento
                    </h3>

                    <p className="max-w-xl border-3 border-ube rounded-lg p-4 w-full">
                        Guarde seus acessórios em local seco, protegido da luz
                        solar direta e do calor excessivo. Sempre que possível,
                        mantenha-os em caixas, saquinhos ou compartimentos
                        individuais para evitar atrito e preservar o acabamento
                        artesanal.
                    </p>
                </section>
            </div>
        </>
    );
}
