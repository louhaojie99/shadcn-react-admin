import { DataPreviews } from "./components/DataPreviews"
import { FoundationPreviews } from "./components/FoundationPreviews"
import { OverlayPreviews } from "./components/OverlayPreviews"
import { SearchPreviews } from "./components/SearchPreviews"

export const FrontendAssets = () => {
  return (
    <div className="mx-auto w-full max-w-384 px-4 py-6 sm:px-6 sm:py-8">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-xl font-semibold tracking-tight">前端资产</h1>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          直接查看 src/components 中组件的真实视觉效果与交互状态。
        </p>
      </header>

      <section aria-labelledby="foundation-components-title">
        <h2 id="foundation-components-title" className="mb-4 text-base font-semibold">
          基础组件
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <FoundationPreviews />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="overlay-components-title">
        <h2 id="overlay-components-title" className="mb-4 text-base font-semibold">
          浮层与反馈
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <OverlayPreviews />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="data-components-title">
        <h2 id="data-components-title" className="mb-4 text-base font-semibold">
          表单与数据展示
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          <DataPreviews />
          <SearchPreviews />
        </div>
      </section>
    </div>
  )
}
