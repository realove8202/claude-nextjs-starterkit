"use client";

import * as React from "react";
import {
  ArrowRightIcon,
  MoonIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  TypeIcon,
  ZapIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";

const features = [
  {
    icon: ZapIcon,
    title: "Next.js 15 + Turbopack",
    description:
      "App Router와 Turbopack이 켜진 상태로 즉시 개발을 시작할 수 있습니다.",
  },
  {
    icon: PaletteIcon,
    title: "Tailwind CSS v4",
    description:
      "설정 파일 없이 globals.css의 @theme으로 디자인 토큰을 관리합니다.",
  },
  {
    icon: SparklesIcon,
    title: "shadcn/ui 컴포넌트",
    description:
      "복사해서 소유하는 접근성 좋은 컴포넌트가 미리 추가되어 있습니다.",
  },
  {
    icon: MoonIcon,
    title: "다크모드 내장",
    description:
      "next-themes로 라이트/다크/시스템 테마를 새로고침해도 유지합니다.",
  },
  {
    icon: TypeIcon,
    title: "TypeScript",
    description: "엄격한 타입 설정과 @/* 경로 별칭이 기본 구성되어 있습니다.",
  },
  {
    icon: RocketIcon,
    title: "베스트 프랙티스 구조",
    description:
      "components / ui / lib / hooks 폴더 구조 예시가 함께 제공됩니다.",
  },
];

export default function Home() {
  const [email, setEmail] = React.useState("");

  return (
    <div className="mx-auto max-w-6xl px-4">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 py-20 text-center md:py-28">
        <Badge variant="secondary" className="gap-1.5">
          <SparklesIcon className="size-3.5" />
          Next.js 15 Starter Kit
        </Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-balance md:text-6xl">
          바로 개발을 시작하는 웹 스타터 킷
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground text-balance">
          Next.js 15 · TypeScript · Tailwind CSS v4 · shadcn/ui · 다크모드가
          미리 세팅되어 있습니다. 클론하고{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            npm run dev
          </code>{" "}
          하면 끝.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" render={<a href="#get-started" />}>
            시작하기
            <ArrowRightIcon />
          </Button>
          <Button
            size="lg"
            variant="outline"
            render={
              <a
                href="https://nextjs.org/docs"
                target="_blank"
                rel="noreferrer"
              />
            }
          >
            Next.js 문서
          </Button>
        </div>
      </section>

      <Separator />

      {/* Features */}
      <section id="features" className="py-16 md:py-20">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight">주요 기능</h2>
          <p className="text-muted-foreground">
            생산성을 높이는 스택이 미리 구성되어 있습니다.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="size-6 text-primary" />
                <CardTitle className="mt-2">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      {/* Component showcase */}
      <section id="components" className="py-16 md:py-20">
        <div className="mb-10 flex flex-col items-center gap-2 text-center">
          <h2 className="text-3xl font-bold tracking-tight">컴포넌트 쇼케이스</h2>
          <p className="text-muted-foreground">
            미리 추가된 shadcn/ui 컴포넌트 예시입니다.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Buttons & badges */}
          <Card>
            <CardHeader>
              <CardTitle>버튼 &amp; 배지</CardTitle>
              <CardDescription>다양한 variant를 지원합니다.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Card>
            <CardHeader>
              <CardTitle>설치 방법</CardTitle>
              <CardDescription>탭으로 패키지 매니저를 선택하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="npm">
                <TabsList>
                  <TabsTrigger value="npm">npm</TabsTrigger>
                  <TabsTrigger value="pnpm">pnpm</TabsTrigger>
                  <TabsTrigger value="yarn">yarn</TabsTrigger>
                </TabsList>
                <TabsContent value="npm">
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-sm">
                    npm install
                  </pre>
                </TabsContent>
                <TabsContent value="pnpm">
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-sm">
                    pnpm install
                  </pre>
                </TabsContent>
                <TabsContent value="yarn">
                  <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-3 font-mono text-sm">
                    yarn
                  </pre>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Toast form */}
          <Card>
            <CardHeader>
              <CardTitle>뉴스레터 &amp; 토스트</CardTitle>
              <CardDescription>
                Input / Label과 Sonner 토스트 예시입니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                className="flex flex-col gap-3 sm:flex-row sm:items-end"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!email) {
                    toast.error("이메일을 입력해 주세요.");
                    return;
                  }
                  toast.success("구독 완료!", {
                    description: `${email} 주소로 소식을 보내드릴게요.`,
                  });
                  setEmail("");
                }}
              >
                <div className="flex-1 space-y-1.5">
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <Button type="submit">구독</Button>
              </form>
            </CardContent>
            <CardFooter className="gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast("기본 토스트입니다.")}
              >
                기본
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.success("성공 토스트!")}
              >
                성공
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.error("에러 토스트!")}
              >
                에러
              </Button>
            </CardFooter>
          </Card>

          {/* Avatars */}
          <Card>
            <CardHeader>
              <CardTitle>아바타</CardTitle>
              <CardDescription>그룹 아바타 예시입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <AvatarGroup>
                <Avatar>
                  <AvatarFallback>영</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>현</AvatarFallback>
                </Avatar>
                <Avatar>
                  <AvatarFallback>조</AvatarFallback>
                </Avatar>
                <AvatarGroupCount>+5</AvatarGroupCount>
              </AvatarGroup>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Get started */}
      <section
        id="get-started"
        className="flex flex-col items-center gap-6 py-20 text-center md:py-28"
      >
        <h2 className="text-3xl font-bold tracking-tight">지금 시작하세요</h2>
        <p className="max-w-xl text-muted-foreground text-balance">
          이 템플릿을 복사한 뒤 원하는 컴포넌트를 추가하며 바로 개발을 시작할 수
          있습니다.
        </p>
        <pre className="w-full max-w-md overflow-x-auto rounded-lg bg-muted p-4 text-left font-mono text-sm">
          {`npm install\nnpm run dev`}
        </pre>
        <Button
          size="lg"
          onClick={() =>
            toast.success("환영합니다!", {
              description: "스타터 킷으로 멋진 프로젝트를 만들어 보세요.",
            })
          }
        >
          <RocketIcon />
          환영 토스트 보기
        </Button>
      </section>
    </div>
  );
}
